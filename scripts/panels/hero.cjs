'use strict';
/** Banner: name, headline, an availability stamp and a one-line spec. Kept short on purpose. */
const { Doc } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const TITLE = 'Tiya Agarwal, full-stack and AI/ML developer. Building intelligent systems. Engineering what comes next. B.Tech CS at VIT Vellore, class of 2027, based in Vellore, India; open to SWE and AI/ML roles.';

function stamp(doc, cx, cy, r, id, centreSize) {
  const centre = K.serif(doc, '2027', { x: 0, y: 0, size: centreSize, fill: C.accent, anchor: 'middle' });
  return K.stamp(doc, {
    cx, cy, r, id, text: 'OPEN TO SWE & AI/ML ROLES · ',
    center: `<g transform="translate(${cx} ${cy + centreSize * 0.3})">${centre.svg}</g>` +
      K.label(doc, 'class of', { x: cx, y: cy - centreSize * 0.55, size: centreSize * 0.36, anchor: 'middle', fill: C.accent }).svg,
  });
}

function hero() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  const W = 720, H = 252, X = 44, R = W - 44;
  let s = K.sheet(doc, W, H, { id: 'c' });

  s += K.label(doc, 'Full-stack & AI/ML developer', { x: X, y: 58, size: 10, fill: C.accent, tracking: 0.14 }).svg;
  const name = K.serif(doc, 'Tiya Agarwal', { x: X - 3, y: 128, size: 72, tracking: -0.03, fill: '#fff' });
  s += `<g class="up">${K.gradientText(doc, 'nm', name.svg, X - 8, 66, name.width + 16, 82)}</g>`;
  s += K.sparkle(X + name.width + 18, 84, 8, C.lilac, 0) + K.sparkle(X + name.width + 38, 106, 4, C.ink, 1.2);

  const h1 = K.serif(doc, 'Building intelligent systems.', { x: X, y: 176, size: 21, tracking: -0.01 });
  const h2 = K.serif(doc, 'Engineering what comes next.', { x: X, y: 203, size: 21, tracking: -0.01, fill: C.lilac });
  s += h1.svg + h2.svg;
  const a = X + doc.measure(f.serif, 'Building ', 21, -0.01);
  const b = a + doc.measure(f.serif, 'intelligent', 21, -0.01);
  s += `<path class="draw" pathLength="1" style="animation-delay:.6s" d="M${a + 1} 183 C ${a + 30} 179, ${b - 40} 185, ${b + 2} 180" stroke="${C.accent}" stroke-width="1.8" stroke-linecap="round"/>`;

  s += stamp(doc, 604, 112, 56, 'st', 20);
  s += K.label(doc, 'Vellore, India · B.Tech CS, VIT Vellore', { x: R, y: 203, size: 9, anchor: 'end', fill: C.ink3 }).svg;
  return doc.render({ width: W, height: H, body: s, title: TITLE });
}

/** Phone variant for a ~360 px column. */
function heroMobile() {
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  const W = 400, H = 272, X = 28;
  let s = K.sheet(doc, W, H, { id: 'cm', pad: X });
  s += K.label(doc, 'Full-stack & AI/ML developer', { x: X, y: 52, size: 9.5, fill: C.accent, tracking: 0.12 }).svg;
  s += stamp(doc, 334, 66, 40, 'stm', 15);
  const name = K.serif(doc, 'Tiya Agarwal', { x: X - 2, y: 150, size: 50, tracking: -0.03, fill: '#fff' });
  s += `<g class="up">${K.gradientText(doc, 'nmm', name.svg, X - 6, 104, name.width + 12, 60)}</g>`;
  s += K.serif(doc, 'Building intelligent systems.', { x: X, y: 192, size: 19, tracking: -0.01 }).svg;
  s += K.serif(doc, 'Engineering what comes next.', { x: X, y: 217, size: 19, tracking: -0.01, fill: C.lilac }).svg;
  s += K.label(doc, 'Vellore, India · B.Tech CS, VIT · 2027', { x: X, y: 244, size: 8.5, fill: C.ink3 }).svg;
  return doc.render({ width: W, height: H, body: s, title: TITLE });
}

module.exports = { 'hero.svg': hero, 'hero-mobile.svg': heroMobile };
