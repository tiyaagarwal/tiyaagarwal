'use strict';
/**
 * Four project cards (shown two per row) and the strip that heads them.
 * Every fact here comes from the project's own README.
 */
const { Doc } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;

const PROJECTS = [
  {
    file: 'rootpilot', name: 'RootPilot', kind: 'AIOps observability', flagship: true,
    desc: 'Live telemetry over RabbitMQ, rolling Z-score anomaly detection, and a Gemini copilot that answers root-cause questions.',
    stack: ['Java', 'Spring Boot', 'RabbitMQ', 'Redis', 'Gemini'],
  },
  {
    file: 'mockmate', name: 'MockMate', kind: 'AI mock interviews',
    desc: 'Gemini writes role-specific questions, candidates record video answers in the browser, and Vertex AI transcribes and scores them.',
    stack: ['FastAPI', 'React', 'MongoDB', 'Vertex AI', 'AWS S3'],
  },
  {
    file: 'raglean', name: 'raglean', kind: 'RAG infrastructure',
    desc: 'Semantic cache, complexity-based routing and context compression for RAG: 91% lower cost on a 27-query benchmark (simulated provider).',
    stack: ['Python', 'FastAPI', 'FAISS', 'scikit-learn'],
  },
  {
    file: 'anemia-sense', name: 'Anemia-Sense', kind: 'Explainable ML',
    desc: 'Classifies anemia type from a CBC panel across 9 diagnostic classes, with a SHAP explanation for every prediction.',
    stack: ['Python', 'scikit-learn', 'SHAP', 'Flask'],
  },
];

const W = 360, X = 26, R = W - 26;
const DESC = { size: 13, lineHeight: 20, width: R - X };

/** all cards share one height, set by the longest description */
function cardHeight() {
  const doc = new Doc();
  const f = K.faces();
  const lines = Math.max(...PROJECTS.map((p) => doc.wrap(p.desc, f.regular, DESC.size, DESC.width).length));
  // last baseline + gap, rule, chips (20) and bottom padding
  return 106 + (lines - 1) * DESC.lineHeight + 18 + 12 + 20 + 26;
}

function card(p, i) {
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  const H = cardHeight();
  let s = K.sheet(doc, W, H, { id: `p${i}`, glow: i % 3 });

  const n = String(i + 1).padStart(2, '0');
  s += K.label(doc, `${n} · ${p.kind}`, { x: X, y: 44, size: 9, fill: C.accent, tracking: 0.12 }).svg;
  // "open" badge, top right
  s += `<circle cx="${R - 12}" cy="40" r="13" fill="${C.bg2}" stroke="${C.ink4}" stroke-width=".9"/>` + K.icon('arrowUpRight', R - 19, 33, 14, C.ink2, 1.6);

  const t = K.serif(doc, p.name, { x: X - 1, y: 80, size: 25, tracking: -0.02 });
  s += t.svg;
  if (p.flagship) {
    s += K.sparkle(X + t.width + 12, 64, 5.5, C.lilac, 0.3);
    s += K.label(doc, 'flagship', { x: X + t.width + 24, y: 78, size: 8.5, fill: C.lilac }).svg;
  }
  s += K.body(doc, p.desc, { x: X, y: 106, ...DESC }).svg;
  const ry = H - 58;
  s += `<line x1="${X}" y1="${ry}" x2="${R}" y2="${ry}" stroke="${K.ruleGrad(doc, X, R)}" stroke-width=".8" opacity=".7"/>`;
  s += K.chips(doc, p.stack, { x: X, y: ry + 12, maxW: R - X, size: 9.5, h: 20, gap: 5, padX: 7 }).svg;

  return doc.render({ width: W, height: H, body: s, title: `${p.name}, ${p.kind.toLowerCase()}${p.flagship ? ' (flagship)' : ''}: ${p.desc} Built with ${p.stack.join(', ')}.` });
}

function header() {
  const doc = new Doc();
  const H = 58;
  let s = K.sheet(doc, 720, H, { id: 'ph', glow: 2, stars: false });
  s += K.label(doc, 'Selected projects', { x: 44, y: 34, size: 10, fill: C.accent, tracking: 0.14 }).svg;
  s += K.sparkle(32, 30.5, 4, C.accent, 0, true);
  s += K.label(doc, '4 of my builds · the rest are pinned below', { x: 676, y: 34, size: 9, anchor: 'end', fill: C.ink3 }).svg;
  return doc.render({ width: 720, height: H, body: s, title: 'Selected projects: four of my builds; the rest are pinned below.' });
}

const out = { 'projects/header.svg': header };
PROJECTS.forEach((p, i) => { out[`projects/${p.file}.svg`] = () => card(p, i); });
module.exports = out;
