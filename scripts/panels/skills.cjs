'use strict';
/** § 4 Toolkit: an index, not a self-assessment. Each tool points to where it was used. */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const W = 720;
const X = 48;
const R = W - 48;

// Roman numerals are plates in § 3; § 2 is experience, § 5 honours.
const COLS = [
  [
    ['Languages', [['Python', 'II, IV, V, VI'], ['TypeScript', 'I'], ['Java', 'I'], ['JavaScript', 'III, VII, §2'], ['SQL', '§2']]],
    ['AI / ML', [['Gemini', 'I, II, III'], ['LangChain', 'III'], ['scikit-learn', 'IV, V, VI'], ['FAISS', 'III, IV']]],
    ['Security', [['Burp Suite', 'VII'], ['Postman', 'VII']]],
  ],
  [
    ['Frontend & backend', [['React', 'I, II, III'], ['Spring Boot', 'I'], ['FastAPI', 'II, IV'], ['Node.js', 'III, VII'], ['Express', 'III, VII']]],
    ['Data & infrastructure', [['PostgreSQL', 'I'], ['MongoDB', 'II, III'], ['Redis', 'I'], ['RabbitMQ', 'I'], ['AWS', 'II, §5'], ['Docker', '']]],
  ],
];

function skills() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  let s = K.opener(doc, { y: 124, mark: '§4', title: 'Toolkit' });
  s += K.body(doc, 'An index rather than a self-assessment: no bars, no percentages. Each tool points to the plates where it was used.', { x: X, y: 168, width: 520, size: 15 }).svg;

  const top = 250;
  const colW = (R - X - 48) / 2;
  let bottom = 0;
  COLS.forEach((groups, ci) => {
    const x = X + ci * (colW + 48);
    let y = top;
    groups.forEach(([g, items], gi) => {
      s += K.label(doc, g, { x, y, size: 9.5, fill: C.accent, tracking: 0.12 }).svg;
      s += `<line x1="${x}" y1="${y + 9}" x2="${fx(x + colW)}" y2="${y + 9}" stroke="${K.ruleGrad(doc)}" stroke-width="1"/>`;
      y += 34;
      items.forEach(([name, ref], ii) => {
        const t = doc.text(name, { x, y, size: 15, face: f.regular, fill: C.ink });
        let row = t.svg;
        if (ref) {
          const r = doc.text(ref, { x: x + colW, y, size: 13.5, face: f.serif, fill: C.accent, anchor: 'end' });
          row += K.leader(x + t.width + 8, r.x - 8, y - 4) + r.svg;
        }
        s += `<g class="fi" style="animation-delay:${fx(0.1 + (ci * 6 + gi * 3 + ii) * 0.03)}s">${row}</g>`;
        y += 27;
      });
      y += 22;
    });
    if (ci) s += `<line x1="${fx(x - 24)}" y1="${top - 8}" x2="${fx(x - 24)}" y2="${y - 34}" stroke="${C.ink4}" stroke-width=".8"/>`;
    bottom = Math.max(bottom, y);
  });
  s += K.label(doc, 'I–VII: plates in §3 · §2 experience · §5 honours', { x: X, y: bottom + 2, size: 8.5, tracking: 0.06 }).svg;

  const H = bottom + 56;
  const sheet = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: '§4 · Toolkit', folio: '4', id: 'k' });
  return doc.render({
    width: W, height: H, body: sheet + s,
    title: 'Toolkit, indexed by where each tool was used. Languages: Python, TypeScript, Java, JavaScript, SQL. AI/ML: Gemini, LangChain, scikit-learn, FAISS. Frontend and backend: React, Spring Boot, FastAPI, Node.js, Express. Data and infrastructure: PostgreSQL, MongoDB, Redis, RabbitMQ, AWS, Docker. Security: Burp Suite, Postman.',
  });
}

module.exports = { 'skills.svg': skills };
