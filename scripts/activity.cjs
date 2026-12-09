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
        weeks { contributionDays { date contributionCount contributionLevel } }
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

const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
// night ramp: empty squares are faint outlines, then violet warming to peach
const RAMP = ['none', '#3E2F66', '#7458CC', '#C68DF2', '#FFAE8E'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function render(s) {
  const cache = JSON.parse(fs.readFileSync(path.join(__dirname, 'glyphs.json'), 'utf8'));
  const faces = { serif: new CachedFace('f', cache.serif), regular: new CachedFace('r', cache.regular), mono: new CachedFace('j', cache.mono) };
  faces.medium = faces.regular;
  K.setFaces(faces);

  const doc = new Doc();
  const W = 720;
  const X = 48;
  const R = W - X;
  doc.css.push(K.MOTION_CSS);
  // swatches for the language bar: two colours, then patterns
  doc.defs.push(
    `<pattern id="lp1" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="${C.ink}" stroke-width="1.3"/></pattern>`,
    `<pattern id="lp2" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.1" fill="${C.ink}"/></pattern>`,
    `<pattern id="lp3" width="4" height="4" patternUnits="userSpaceOnUse"><line x1="0" y1="2" x2="4" y2="2" stroke="${C.ink3}" stroke-width="1"/></pattern>`,
  );
  const SW = [C.accent, C.lilac, 'url(#lp1)', 'url(#lp2)', 'url(#lp3)'];

  let body = K.opener(doc, { y: 124, mark: '§6', title: 'Activity' });
  body += K.label(doc, 'Live from GitHub · redrawn daily', { x: R, y: 118, size: 9, anchor: 'end', fill: C.ink2 }).svg;

  // the three counts
  const fmt = (n) => n.toLocaleString('en-US');
  const stats = [[fmt(s.total), 'contributions, last 12 months'], [String(s.activeDays), 'active days'], [String(s.repos), 'public repositories']];
  stats.forEach(([n, l], i) => {
    const x = X + i * 208;
    body += doc.text(n, { x: x - 1, y: 200, size: 40, face: faces.serif, fill: i ? C.ink : C.accent, tracking: -0.025 }).svg;
    body += K.label(doc, l, { x, y: 222, size: 9 }).svg;
  });

  // calendar on graph paper
  const GY = 270;
  const cols = s.weeks.length;
  const pitch = (R - X) / cols;
  const cell = pitch - 2.6;
  let lastLabel = -10;
  let cells = '';
  s.weeks.forEach((w, ci) => {
    const x = X + ci * pitch;
    const first = w.contributionDays.find((d) => d.date.endsWith('-01'));
    if (first && ci - lastLabel > 3 && ci < cols - 2) {
      body += K.label(doc, MONTHS[Number(first.date.slice(5, 7)) - 1], { x, y: GY - 12, size: 8.5 }).svg;
      lastLabel = ci;
    }
    w.contributionDays.forEach((d) => {
      const row = new Date(`${d.date}T00:00:00Z`).getUTCDay();
      const lv = LEVEL[d.contributionLevel] || 0;
      cells += lv
        ? `<rect x="${fx(x)}" y="${fx(GY + row * pitch)}" width="${fx(cell)}" height="${fx(cell)}" fill="${RAMP[lv]}"/>`
        : `<rect x="${fx(x + 0.4)}" y="${fx(GY + row * pitch + 0.4)}" width="${fx(cell - 0.8)}" height="${fx(cell - 0.8)}" stroke="${C.ink4}" stroke-width=".7"/>`;
    });
  });
  body += `<g class="fi">${cells}</g>`;
  // today, circled by hand
  const lastWeek = s.weeks[cols - 1].contributionDays;
  const today = lastWeek[lastWeek.length - 1];
  const tr = new Date(`${today.date}T00:00:00Z`).getUTCDay();
  const tx = X + (cols - 1) * pitch + cell / 2, ty = GY + tr * pitch + cell / 2;
  body += `<ellipse cx="${fx(tx)}" cy="${fx(ty)}" rx="${fx(cell)}" ry="${fx(cell * 0.92)}" stroke="${C.accent}" stroke-width="1.2" transform="rotate(-12 ${fx(tx)} ${fx(ty)})"/>`;

  // legend
  const ly = GY + 7 * pitch + 14;
  body += K.label(doc, 'Each square is a day · today circled', { x: X, y: ly + cell - 1, size: 8 }).svg;
  let lx = R - 5 * (cell + 4) - 30;
  body += K.label(doc, 'less', { x: lx - 8, y: ly + cell - 1, size: 8, anchor: 'end' }).svg;
  RAMP.forEach((c, i) => {
    body += i
      ? `<rect x="${fx(lx)}" y="${fx(ly)}" width="${fx(cell)}" height="${fx(cell)}" fill="${c}"/>`
      : `<rect x="${fx(lx + 0.4)}" y="${fx(ly + 0.4)}" width="${fx(cell - 0.8)}" height="${fx(cell - 0.8)}" stroke="${C.ink4}" stroke-width=".7"/>`;
    lx += cell + 4;
  });
  body += K.label(doc, 'more', { x: lx + 4, y: ly + cell - 1, size: 8 }).svg;

  // languages by code volume, as a printed bar
  const by = ly + 64;
  body += K.label(doc, 'Languages · share of code in public repositories', { x: X, y: by - 12, size: 9, fill: C.ink }).svg;
  let bx = X;
  const bw = R - X;
  s.langs.forEach((l, i) => {
    const w = Math.max(2, bw * l.share - 3);
    body += `<rect class="grow" style="animation-delay:${fx(0.2 + i * 0.1)}s" x="${fx(bx)}" y="${by}" width="${fx(w)}" height="14" fill="${SW[i]}" stroke="${C.ink}" stroke-width=".8"/>`;
    bx += bw * l.share;
  });
  let kx = X;
  s.langs.forEach((l, i) => {
    body += `<rect x="${fx(kx)}" y="${by + 32}" width="12" height="12" fill="${SW[i]}" stroke="${C.ink}" stroke-width=".8"/>`;
    const t = doc.text(l.name, { x: kx + 19, y: by + 43, size: 13.5, face: faces.regular, fill: C.ink });
    const p = K.label(doc, `${Math.round(l.share * 100)}%`, { x: kx + 25 + t.width, y: by + 43, size: 9 });
    body += t.svg + p.svg;
    kx += 25 + t.width + p.width + 26;
  });

  const H = by + 98;
  const sheet = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: '§6 · Activity', folio: '6', id: 'ac' });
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
