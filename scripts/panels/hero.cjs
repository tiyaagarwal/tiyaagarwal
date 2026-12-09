'use strict';
/** Cover sheet: name, headline, a rubber stamp for availability, and a contents strip. */
const { Doc } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const W = 720;
const H = 660;
const X = 48;
const R = W - 48;

function hero() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  let s = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: 'Cover · 2026–27', folio: 'i', id: 'c' });

  s += K.label(doc, 'Full-stack & AI/ML developer', { x: X, y: 98, size: 11, fill: C.accent, tracking: 0.14 }).svg;
  // name, two lines, set large
  const n1 = K.serif(doc, 'Tiya', { x: X - 4, y: 198, size: 118, tracking: -0.035, fill: '#fff' });
  const n2 = K.serif(doc, 'Agarwal', { x: X - 4, y: 304, size: 118, tracking: -0.035, fill: '#fff' });
  s += `<g class="up">${K.gradientText(doc, 'nm', n1.svg + n2.svg, X - 10, 96, 500, 246)}</g>`;
  // a few stars around the name
  s += K.sparkle(X + n1.width + 26, 124, 9, C.lilac, 0) + K.sparkle(X + n1.width + 52, 150, 4.5, C.ink, 1.2) + K.sparkle(X + n2.width + 4, 230, 6, C.accent, 2.1) + K.sparkle(468, 98, 3.5, C.ink2, 0.6);

  // availability stamp
  const centre = K.serif(doc, '2027', { x: 0, y: 0, size: 22, fill: C.accent, anchor: 'middle' });
  const cx = 584, cy = 172;
  s += K.stamp(doc, {
    cx, cy, r: 64, text: 'OPEN TO SWE & AI/ML ROLES · OPEN TO SWE & AI/ML ROLES · ', id: 'st',
    center: `<g transform="translate(${cx} ${cy + 8})">${centre.svg}</g>` + K.label(doc, 'class of', { x: cx, y: cy - 14, size: 8.5, anchor: 'middle', fill: C.accent }).svg,
  });

  // double rule
  s += `<line x1="${X}" y1="352" x2="${R}" y2="352" stroke="${K.auroraGrad(doc, 'rl', X, R)}" stroke-width="1.6"/><line x1="${X}" y1="357" x2="${R}" y2="357" stroke="${C.ink4}" stroke-width=".7"/>`;

  // headline with a hand-drawn swash under "intelligent"
  const h1 = K.serif(doc, 'Building intelligent systems.', { x: X, y: 400, size: 31, tracking: -0.015 });
  const h2 = K.serif(doc, 'Engineering what comes next.', { x: X, y: 440, size: 31, tracking: -0.015, fill: C.lilac });
  s += h1.svg + h2.svg;
  const a = X + doc.measure(f.serif, 'Building ', 31, -0.015);
  const b = a + doc.measure(f.serif, 'intelligent', 31, -0.015);
  s += `<path class="draw" pathLength="1" style="animation-delay:.6s" d="M${a + 2} 410 C ${a + 40} 405, ${b - 60} 413, ${b + 2} 406" stroke="${C.accent}" stroke-width="2.2" stroke-linecap="round"/>`;

  // description and a small spec column
  s += K.body(doc, 'Full-stack & AI/ML developer building RAG pipelines, LLM-integrated tools and REST API platforms.', { x: X, y: 492, width: 360, size: 15.5 }).svg;
  const spec = [['Based in', 'Vellore, India'], ['Studying', 'B.Tech CS, VIT Vellore'], ['Class of', '2027'], ['Focus', 'AI/ML · backend systems']];
  const sx = 440;
  spec.forEach(([k, v], i) => {
    const y = 488 + i * 26;
    const l = K.label(doc, k, { x: sx, y, size: 9.5 });
    const t = doc.text(v, { x: R, y, size: 13.5, face: f.regular, fill: C.ink, anchor: 'end' });
    s += l.svg + K.leader(sx + l.width + 8, t.x - 8, y - 3) + t.svg;
  });

  // contents strip
  const cy2 = 598;
  s += `<line x1="${X}" y1="${cy2 - 24}" x2="${R}" y2="${cy2 - 24}" stroke="${C.ink4}" stroke-width=".8"/>`;
  s += K.label(doc, 'Contents', { x: X, y: cy2, size: 9.5, fill: C.accent }).svg;
  const items = ['About', 'Experience', 'Projects', 'Toolkit', 'Honours', 'Activity', 'Contact'];
  let ix = X + 86;
  items.forEach((it, i) => {
    const n = doc.text(`${i + 1}`, { x: ix, y: cy2, size: 11, face: f.serif, fill: C.accent });
    const t = doc.text(it, { x: ix + n.width + 5, y: cy2, size: 12.5, face: f.regular, fill: C.ink2 });
    s += n.svg + t.svg;
    ix += n.width + 5 + t.width + 15;
  });

  return doc.render({
    width: W, height: H, body: s,
    title: 'Tiya Agarwal. Building intelligent systems. Engineering what comes next. Full-stack and AI/ML developer building RAG pipelines, LLM-integrated tools and REST API platforms. Based in Vellore, India; B.Tech CS at VIT Vellore, class of 2027; open to SWE and AI/ML roles.',
  });
}

/** Phone variant: same sheet, re-set for a 400 px column. */
function heroMobile() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  const W2 = 400, X2 = 28, R2 = 372;
  let s = '';
  s += K.label(doc, 'Full-stack & AI/ML developer', { x: X2, y: 88, size: 10, fill: C.accent, tracking: 0.12 }).svg;
  const n1 = K.serif(doc, 'Tiya', { x: X2 - 3, y: 166, size: 80, tracking: -0.035, fill: '#fff' });
  const n2 = K.serif(doc, 'Agarwal', { x: X2 - 3, y: 236, size: 80, tracking: -0.035, fill: '#fff' });
  s += `<g class="up">${K.gradientText(doc, 'nmm', n1.svg + n2.svg, X2 - 6, 96, 340, 168)}</g>`;
  s += K.sparkle(X2 + n1.width + 18, 112, 7, C.lilac, 0) + K.sparkle(X2 + n1.width + 38, 132, 3.5, C.ink, 1.2);
  const cx = 318, cy = 124;
  const centre = K.serif(doc, '2027', { x: 0, y: 0, size: 16, fill: C.accent, anchor: 'middle' });
  s += K.stamp(doc, {
    cx, cy, r: 46, text: 'OPEN TO SWE & AI/ML ROLES · ', id: 'stm',
    center: `<g transform="translate(${cx} ${cy + 6})">${centre.svg}</g>` + K.label(doc, 'class of', { x: cx, y: cy - 11, size: 7, anchor: 'middle', fill: C.accent }).svg,
  });
  s += `<line x1="${X2}" y1="272" x2="${R2}" y2="272" stroke="${K.auroraGrad(doc, 'rlm', X2, R2)}" stroke-width="1.6"/><line x1="${X2}" y1="277" x2="${R2}" y2="277" stroke="${C.ink4}" stroke-width=".7"/>`;
  s += K.serif(doc, 'Building intelligent systems.', { x: X2, y: 312, size: 23, tracking: -0.015 }).svg;
  s += K.serif(doc, 'Engineering what comes next.', { x: X2, y: 342, size: 23, tracking: -0.015, fill: C.lilac }).svg;
  const d = K.body(doc, 'Full-stack & AI/ML developer building RAG pipelines, LLM-integrated tools and REST API platforms.', { x: X2, y: 384, width: R2 - X2, size: 15, lineHeight: 23.5 });
  s += d.svg;
  const spec = [['Based in', 'Vellore, India'], ['Studying', 'B.Tech CS, VIT Vellore'], ['Class of', '2027'], ['Focus', 'AI/ML · backend systems']];
  const y0 = 384 + d.height + 22;
  spec.forEach(([k, v], i) => {
    const y = y0 + i * 25;
    const l = K.label(doc, k, { x: X2, y, size: 9 });
    const t = doc.text(v, { x: R2, y, size: 13.5, face: f.regular, fill: C.ink, anchor: 'end' });
    s += l.svg + K.leader(X2 + l.width + 8, t.x - 8, y - 3) + t.svg;
  });
  const H2 = y0 + 3 * 25 + 56;
  const sheet = K.sheet(doc, W2, H2, { head: 'Engineering notebook', section: 'Cover', folio: 'i', id: 'cm', pad: X2 });
  return doc.render({
    width: W2, height: H2, body: sheet + s,
    title: 'Tiya Agarwal. Building intelligent systems. Engineering what comes next. Full-stack and AI/ML developer building RAG pipelines, LLM-integrated tools and REST API platforms. Based in Vellore, India; B.Tech CS at VIT Vellore, class of 2027; open to SWE and AI/ML roles.',
  });
}

module.exports = { 'hero.svg': hero, 'hero-mobile.svg': heroMobile };
