'use strict';
/** Toolkit: one row of chips per group. No bars, no percentages. */
const { Doc } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;

const GROUPS = [
  ['Languages', ['Python', 'TypeScript', 'Java', 'JavaScript', 'SQL']],
  ['AI / ML', ['Gemini', 'LangChain', 'scikit-learn', 'FAISS']],
  ['Web & backend', ['React', 'Spring Boot', 'FastAPI', 'Node.js', 'Express']],
  ['Data & infra', ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'AWS', 'Docker']],
  ['Security', ['Burp Suite', 'Postman']],
];

function stack() {
  const doc = new Doc();
  const W = 720, X = 44, R = W - 44, Y0 = 70, PITCH = 29;
  const H = Y0 + (GROUPS.length - 1) * PITCH + 21 + 30;
  let s = K.sheet(doc, W, H, { id: 'tk', glow: 1 });
  s += K.label(doc, 'Toolkit', { x: X, y: 40, size: 10, fill: C.accent, tracking: 0.14 }).svg;
  s += `<line x1="${X}" y1="51" x2="${R}" y2="51" stroke="${K.ruleGrad(doc, X, R)}" stroke-width=".8" opacity=".7"/>`;
  GROUPS.forEach(([name, items], i) => {
    const y = Y0 + i * PITCH;
    s += K.label(doc, name, { x: X, y: y + 14.5, size: 9, fill: C.ink3 }).svg;
    s += K.chips(doc, items, { x: 172, y, maxW: R - 172, size: 10, h: 21, gap: 6, color: C.ink }).svg;
  });
  const title = `Toolkit. ${GROUPS.map(([g, it]) => `${g}: ${it.join(', ')}`).join('. ')}.`;
  return doc.render({ width: W, height: H, body: s, title });
}

module.exports = { 'stack.svg': stack };
