'use strict';
/** § 1 About: a statement, two paragraphs, "currently" margin notes and a tally row. */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const W = 720;
const X = 48;
const R = W - 48;

function about() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  let s = '';

  s += K.opener(doc, { y: 124, mark: '§1', title: 'About' });
  const st = doc.para('I like understanding how systems work — then building something from it.', { x: X, y: 182, size: 27, lineHeight: 35, width: 560, face: f.serif, fill: C.ink, tracking: -0.018 });
  s += `<g class="up">${st.svg}</g>`;

  // left column: the user's own copy
  const top = 182 + st.height + 34;
  const col = 372;
  const p1 = K.body(doc, 'I enjoy working across different layers of technology. Some projects start as research questions around federated learning and machine learning; others become full-stack products, RAG systems, AIOps platforms, or embedded devices.', { x: X, y: top, width: col, size: 15 });
  const p2 = K.body(doc, 'Right now my focus sits at the intersection of AI/ML, backend systems, full-stack development, generative AI and distributed systems.', { x: X, y: top + p1.height + 12, width: col, size: 15 });
  s += `<g class="fi" style="animation-delay:.2s">${p1.svg}${p2.svg}</g>`;
  const leftEnd = top + p1.height + 12 + p2.height;

  // right column: margin notes, ruled like a notebook margin
  const MX = 456;
  s += `<line x1="${MX - 22}" y1="${top - 22}" x2="${MX - 22}" y2="${leftEnd - 10}" stroke="${C.accent}" stroke-width=".9" opacity=".7"/>`;
  s += K.label(doc, 'Currently', { x: MX, y: top - 4, size: 9.5, fill: C.accent }).svg;
  const notes = [
    ['Building', 'AI-powered & full-stack systems.'],
    ['Exploring', 'Federated learning, distributed systems, generative AI & scalable backends.'],
    ['Looking for', 'SWE, AI/ML, full-stack, backend & graduate roles.'],
  ];
  let ny = top + 24;
  notes.forEach(([k, v]) => {
    s += K.label(doc, k, { x: MX, y: ny, size: 9 }).svg;
    const p = doc.para(v, { x: MX, y: ny + 19, size: 13.5, lineHeight: 19, width: R - MX, face: f.regular, fill: C.ink });
    s += p.svg;
    ny += 19 + p.height + 12;
  });

  // tally row
  const ty = Math.max(leftEnd, ny) + 30;
  s += `<line x1="${X}" y1="${ty}" x2="${R}" y2="${ty}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  const tallies = [
    ['8+', 'Projects built', 'Research, full-stack, embedded'],
    ['200+', 'DSA problems', 'Easy, Medium & Hard · LeetCode'],
    ['4+', 'Hackathons', 'ML & web prototypes, end to end'],
  ];
  const cw = (R - X) / 3;
  tallies.forEach(([n, a, b], i) => {
    const x = X + i * cw + (i ? 20 : 0);
    if (i) s += `<line x1="${fx(X + i * cw)}" y1="${ty + 18}" x2="${fx(X + i * cw)}" y2="${ty + 98}" stroke="${C.ink4}" stroke-width=".8"/>`;
    s += `<g class="up" style="animation-delay:${fx(0.3 + i * 0.1)}s">`;
    s += K.serif(doc, n, { x, y: ty + 64, size: 46, fill: i === 1 ? C.accent : C.ink, tracking: -0.03 }).svg;
    s += K.label(doc, a, { x, y: ty + 86, size: 9.5, fill: C.ink }).svg;
    s += K.label(doc, b, { x, y: ty + 102, size: 8.5, tracking: 0.06 }).svg;
    s += '</g>';
  });

  const H = ty + 150;
  const sheet = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: '§1 · About', folio: '1', id: 'a' });
  return doc.render({
    width: W, height: H, body: sheet + s,
    title: 'About. I like understanding how systems work, then building something from it. I enjoy working across different layers of technology: some projects start as research questions around federated learning and machine learning; others become full-stack products, RAG systems, AIOps platforms or embedded devices. Currently building AI-powered and full-stack systems; exploring federated learning, distributed systems, generative AI and scalable backends; looking for SWE, AI/ML, full-stack, backend and graduate roles. 8+ projects built, 200+ DSA problems solved on LeetCode, 4+ hackathons.',
  });
}

module.exports = { 'about.svg': about };
