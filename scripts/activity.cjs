#!/usr/bin/env node
'use strict';
/**
 * Renders assets/activity.svg from live GitHub data.
 *
 * Runs daily in GitHub Actions with the built-in GITHUB_TOKEN, and has no
 * dependencies: text is drawn from scripts/glyphs.json. The README only ever
 * shows the committed SVG, so if GitHub's API fails the script exits without
 * touching the file and the last good card stays up. No error state can reach
 * the profile.
 *
 *   GITHUB_TOKEN=... node scripts/activity.cjs
 *   ACTIVITY_DATA=data.json node scripts/activity.cjs   # render from a saved response
 *   node scripts/activity.cjs --print-query              # the GraphQL query
 */
const fs = require('fs');
const path = require('path');
const { Doc, CachedFace, fx } = require('./lib/type.cjs');
const K = require('./lib/kit.cjs');

const { C } = K;
const LOGIN = process.env.GH_LOGIN || 'tiyaagarwal';
const OUT = path.join(__dirname, '..', 'assets', 'activity.svg');

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
    }
    repositories(ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false, first: 100) {
      totalCount
      nodes { languages(first: 12, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name } } } }
    }
  }
}`;

async function load() {
  if (process.env.ACTIVITY_DATA) return JSON.parse(fs.readFileSync(process.env.ACTIVITY_DATA, 'utf8'));
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is not set');
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'profile-activity-card' },
    body: JSON.stringify({ query: QUERY, variables: { login: LOGIN } }),
  });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  return res.json();
}

function summarise(json) {
  const user = json && json.data && json.data.user;
  if (!user) throw new Error(`unexpected response: ${JSON.stringify(json).slice(0, 300)}`);
  const weeks = user.contributionsCollection.contributionCalendar.weeks;
  const days = weeks.flatMap((w) => w.contributionDays);
  if (days.length < 300) throw new Error(`calendar too short (${days.length} days)`);
  const total = days.reduce((a, d) => a + d.contributionCount, 0);
  const activeDays = days.filter((d) => d.contributionCount > 0).length;
  const bytes = new Map();
  for (const repo of user.repositories.nodes) {
    for (const e of repo.languages.edges) bytes.set(e.node.name, (bytes.get(e.node.name) || 0) + e.size);
  }
  const all = [...bytes.entries()].sort((a, b) => b[1] - a[1]);
  const sum = all.reduce((a, [, v]) => a + v, 0) || 1;
  const top = all.slice(0, 4).map(([name, v]) => ({ name, share: v / sum }));
  const rest = 1 - top.reduce((a, l) => a + l.share, 0);
  if (rest > 0.005) top.push({ name: 'Other', share: rest });
  return { weeks, total, activeDays, repos: user.repositories.totalCount, langs: top };
}

function render(s) {
  const cache = JSON.parse(fs.readFileSync(path.join(__dirname, 'glyphs.json'), 'utf8'));
  const faces = { serif: new CachedFace('f', cache.serif), regular: new CachedFace('r', cache.regular), mono: new CachedFace('j', cache.mono) };
  faces.medium = faces.regular;
  K.setFaces(faces);

  const doc = new Doc();
  const W = 720;
  const X = 44;
  const R = W - X;
  doc.css.push(K.MOTION_CSS);
  // swatches for the language bar: two colours, then patterns
  doc.defs.push(
    `<pattern id="lp1" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="${C.ink}" stroke-width="1.3"/></pattern>`,
    `<pattern id="lp2" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.1" fill="${C.ink}"/></pattern>`,
    `<pattern id="lp3" width="4" height="4" patternUnits="userSpaceOnUse"><line x1="0" y1="2" x2="4" y2="2" stroke="${C.ink3}" stroke-width="1"/></pattern>`,
  );
  const SW = [C.accent, C.lilac, 'url(#lp1)', 'url(#lp2)', 'url(#lp3)'];

  // The contribution calendar itself is left out: GitHub shows it right under the README.
  let body = K.label(doc, 'GitHub activity · last 12 months', { x: X, y: 40, size: 10, fill: C.accent, tracking: 0.14 }).svg;
  body += K.label(doc, 'Live · redrawn daily', { x: R, y: 40, size: 9, anchor: 'end', fill: C.ink3 }).svg;
  body += `<line x1="${X}" y1="51" x2="${R}" y2="51" stroke="${K.ruleGrad(doc, X, R)}" stroke-width=".8" opacity=".7"/>`;

  // the three counts
  const fmt = (n) => n.toLocaleString('en-US');
  const stats = [[fmt(s.total), 'contributions'], [String(s.activeDays), 'active days'], [String(s.repos), 'public repos']];
  stats.forEach(([n, l], i) => {
    const x = X + i * 112;
    body += doc.text(n, { x: x - 1, y: 104, size: 32, face: faces.serif, fill: i ? C.ink : C.accent, tracking: -0.025 }).svg;
    body += K.label(doc, l, { x, y: 124, size: 8.5 }).svg;
  });

  // languages by code volume, as a thin bar with a key
  const LX = 404;
  const bw = R - LX;
  body += K.label(doc, 'Languages · share of code', { x: LX, y: 76, size: 8.5, fill: C.ink2 }).svg;
  let bx = LX;
  s.langs.forEach((l, i) => {
    const w = Math.max(2, bw * l.share - 2);
    body += `<rect class="grow" style="animation-delay:${fx(0.2 + i * 0.1)}s" x="${fx(bx)}" y="86" width="${fx(w)}" height="10" rx="2" fill="${SW[i]}" stroke="${C.ink}" stroke-width=".7"/>`;
    bx += bw * l.share;
  });
  let kx = LX, ky = 120;
  s.langs.forEach((l, i) => {
    const tw = doc.measure(faces.regular, l.name, 12);
    const pct = `${Math.round(l.share * 100)}%`;
    const pw = doc.measure(faces.mono, pct, 8.5, 0.1);
    const itemW = 16 + tw + 5 + pw;
    if (kx > LX && kx + itemW > R) { kx = LX; ky += 20; }
    body += `<rect x="${fx(kx)}" y="${ky - 9}" width="10" height="10" rx="2" fill="${SW[i]}" stroke="${C.ink}" stroke-width=".7"/>`;
    body += doc.text(l.name, { x: kx + 16, y: ky, size: 12, face: faces.regular, fill: C.ink }).svg;
    body += K.label(doc, pct, { x: kx + 21 + tw, y: ky, size: 8.5 }).svg;
    kx += itemW + 16;
  });

  const H = Math.max(156, ky + 34);
  const sheet = K.sheet(doc, W, H, { id: 'ac', glow: 0 });
  return doc.render({
    width: W, height: H, body: sheet + body,
    title: `GitHub activity, redrawn daily: ${fmt(s.total)} contributions in the last 12 months, ${s.activeDays} active days, ${s.repos} public repositories. Languages by share of code: ${s.langs.map((l) => `${l.name} ${Math.round(l.share * 100)}%`).join(', ')}.`,
  });
}

async function main() {
  if (process.argv.includes('--print-query')) { process.stdout.write(QUERY); return; }
  const svg = render(summarise(await load()));
  fs.writeFileSync(OUT, svg);
  console.log(`activity.svg written (${(Buffer.byteLength(svg) / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(`activity card not updated: ${err.message}`);
  process.exit(1);
});
