'use strict';
/**
 * Project cards: one wide flagship card, then four cards shown two per row.
 * Every fact here comes from the project's own README or paper.
 */
const { Doc } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;

const FLAGSHIP = {
  file: 'fedcb', name: 'FedCB-PedBrain', kind: 'Federated learning research', tag: 'journal manuscript submitted',
  desc: 'CBWA is a federated aggregation rule that weights each hospital by a dampened data volume and by how well it handles every tumor type. Trained on real MRI from 16 hospitals, it beat FedAvg on tumor segmentation at all 16.',
  metrics: [['0.769', 'in-network Dice, FedAvg 0.661'], ['16 / 16', 'hospitals with higher Dice'], ['1,091', 'patients, 18 hospitals']],
  stack: ['Python', 'PyTorch', 'Federated learning', 'Medical imaging', 'I3D'],
};

const PROJECTS = [
  {
    file: 'rootpilot', name: 'RootPilot', kind: 'AIOps observability',
    desc: 'Live telemetry over RabbitMQ, rolling Z-score anomaly detection, and a Gemini copilot that answers root-cause questions.',
    stack: ['Java', 'Spring Boot', 'RabbitMQ', 'Redis', 'Gemini'],
  },
  {
    file: 'raglean', name: 'RAGLean', kind: 'RAG infrastructure',
    desc: 'Semantic cache, complexity-based routing and context compression for RAG: 91% lower cost on a 27-query benchmark (simulated provider).',
    stack: ['Python', 'FastAPI', 'FAISS', 'scikit-learn'],
  },
  {
    file: 'raftreplay', name: 'raftreplay', kind: 'Distributed systems', tag: 'live demo',
    desc: 'Raft in TypeScript, tested by a seeded simulator that crashes nodes and cuts the network: 10,000 of 10,000 fuzz seeds pass, and failures replay exactly.',
    stack: ['TypeScript', 'Node.js', 'Raft', 'Fuzz testing'],
  },
  {
    file: 'notevault', name: 'NoteVault', kind: 'Penetration test',
    desc: 'Black-box pentest of a deliberately vulnerable app I built: 10 findings with PoCs and CVSS scores, fixed and verified by a scripted retest.',
    stack: ['Node.js', 'Express', 'Burp Suite', 'CVSS 3.1'],
  },
];

const X = 26;
const DESC = { size: 13, lineHeight: 20 };

/* small cards: 360 wide, shown at 49.3%; the wide card is 730 wide at 100%, so text renders the same size */
const SMALL = 360, WIDE = 730;

/** all small cards share one height, set by the longest description */
function smallHeight() {
  const doc = new Doc();
  const f = K.faces();
  const lines = Math.max(...PROJECTS.map((p) => doc.wrap(p.desc, f.regular, DESC.size, SMALL - 2 * X).length));
  // last baseline + gap, rule, chips (20) and bottom padding
  return 106 + (lines - 1) * DESC.lineHeight + 18 + 12 + 20 + 26;
}

/** shared top of every card: kind label, open badge, title and its tag */
function head(doc, p, n, R) {
  let s = K.label(doc, `${n} · ${p.kind}`, { x: X, y: 44, size: 9, fill: C.accent, tracking: 0.12 }).svg;
  s += `<circle cx="${R - 12}" cy="40" r="13" fill="${C.bg2}" stroke="${C.ink4}" stroke-width=".9"/>` + K.icon('arrowUpRight', R - 19, 33, 14, C.ink2, 1.6);
  const t = K.serif(doc, p.name, { x: X - 1, y: 80, size: 25, tracking: -0.02 });
  s += t.svg;
  if (p.tag) {
    s += K.sparkle(X + t.width + 12, 64, 5.5, C.lilac, 0.3);
    s += K.label(doc, p.tag, { x: X + t.width + 24, y: 78, size: 8.5, fill: C.lilac }).svg;
  }
  return s;
}

function foot(doc, p, H, R) {
  const ry = H - 58;
  let s = `<line x1="${X}" y1="${ry}" x2="${R}" y2="${ry}" stroke="${K.ruleGrad(doc, X, R)}" stroke-width=".8" opacity=".7"/>`;
  s += K.chips(doc, p.stack, { x: X, y: ry + 12, maxW: R - X, size: 9.5, h: 20, gap: 5, padX: 7 }).svg;
  return s;
}

function title(p) {
  const metrics = p.metrics ? ` ${p.metrics.map(([v, l]) => `${v} ${l}`).join('; ')}.` : '';
  return `${p.name}, ${p.kind.toLowerCase()}${p.tag ? ` (${p.tag})` : ''}: ${p.desc}${metrics} Built with ${p.stack.join(', ')}.`;
}

function small(p, i) {
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  const W = SMALL, R = W - X, H = smallHeight();
  let s = K.sheet(doc, W, H, { id: `p${i}`, glow: i % 3 });
  s += head(doc, p, String(i + 2).padStart(2, '0'), R);
  s += K.body(doc, p.desc, { x: X, y: 106, ...DESC, width: R - X }).svg;
  s += foot(doc, p, H, R);
  return doc.render({ width: W, height: H, body: s, title: title(p) });
}

function wide(p) {
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  const W = WIDE, R = W - X;
  const f = K.faces();
  const lines = doc.wrap(p.desc, f.regular, DESC.size, R - X).length;
  const my = 106 + (lines - 1) * DESC.lineHeight + 46; // metric baseline
  const H = my + 24 + 18 + 58;
  let s = K.sheet(doc, W, H, { id: 'pw', glow: 2 });
  s += head(doc, p, '01', R);
  s += K.body(doc, p.desc, { x: X, y: 106, ...DESC, width: R - X }).svg;
  const colW = (R - X) / p.metrics.length;
  p.metrics.forEach(([v, l], j) => {
    const x = X + j * colW;
    if (j) s += `<line x1="${x - 14}" y1="${my - 24}" x2="${x - 14}" y2="${my + 22}" stroke="${C.ink4}" stroke-width=".8" opacity=".8"/>`;
    s += K.serif(doc, v, { x: x - 1, y: my, size: 24, tracking: -0.02 }).svg;
    s += K.label(doc, l, { x, y: my + 20, size: 8.5, fill: C.ink3, tracking: 0.08 }).svg;
  });
  s += foot(doc, p, H, R);
  return doc.render({ width: W, height: H, body: s, title: title(p) });
}

const out = { [`projects/${FLAGSHIP.file}.svg`]: () => wide(FLAGSHIP) };
PROJECTS.forEach((p, i) => { out[`projects/${p.file}.svg`] = () => small(p, i); });
module.exports = out;
