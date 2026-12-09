'use strict';
/**
 * § 3 Projects, drawn as plates. Every figure is a schematic of what the
 * project's own documentation describes; none is a screenshot.
 */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const HEAD = 'Tiya Agarwal — engineering notebook';

/* ---------- shared pieces ---------- */
function setup() {
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  doc.defs.push(`<pattern id="gp" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" stroke="${C.rule}" stroke-width=".6"/></pattern>`);
  K.hatch(doc, 'ht');
  return doc;
}

/** plate number, kicker, name, description. Returns { svg, bottom } (bottom = last baseline). */
function plateHead(doc, { x, y, w, num, kicker, name, size = 40, desc, descSize = 15, repo, right }) {
  const f = K.faces();
  let s = '';
  const a = K.label(doc, `Plate ${num}`, { x, y, size: 10, fill: C.accent, tracking: 0.14 });
  s += a.svg + K.label(doc, `· ${kicker}`, { x: x + a.width + 8, y, size: 10, tracking: 0.1 }).svg;
  if (repo) s += K.label(doc, `github.com/tiyaagarwal/${repo}`, { x: right, y, size: 9, anchor: 'end', tracking: 0.02, fill: C.ink3 }).svg;
  const ny = y + size + 4;
  s += K.serif(doc, name, { x: x - 2, y: ny, size, tracking: -0.025 }).svg;
  const dy = ny + 32;
  const lh = descSize * 1.58;
  const d = doc.para(desc, { x, y: dy, width: w, size: descSize, lineHeight: lh, face: f.regular, fill: C.ink2 });
  s += d.svg;
  return { svg: s, bottom: dy + d.height - lh };
}

/** graph-paper inset with a caption under it */
function fig(doc, x, y, w, h, caption) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.bg2}" opacity=".7"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#gp)" opacity=".9"/>`;
  s += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="9.5" stroke="${C.ink4}" stroke-width=".9"/>`;
  if (caption) s += K.label(doc, caption, { x, y: y + h + 17, size: 8.5, tracking: 0.08 }).svg;
  return s;
}

function builtWith(doc, x, y, maxW, stack) {
  if (maxW < 300) { // narrow plate: label above the chips
    const l = K.label(doc, 'Built with', { x, y: y + 4, size: 9, fill: C.ink });
    const c = K.chips(doc, stack, { x, y: y + 14, maxW });
    return { svg: l.svg + c.svg, height: c.height + 14 };
  }
  const l = K.label(doc, 'Built with', { x, y: y + 15, size: 9, fill: C.ink });
  const c = K.chips(doc, stack, { x: x + l.width + 12, y, maxW: maxW - l.width - 12 });
  return { svg: l.svg + c.svg, height: c.height };
}

function note(doc, n, text, x, y, w, size = 12.5) {
  const f = K.faces();
  const p = doc.para(text, { x: x + 24, y, width: w - 24, size, lineHeight: size * 1.5, face: f.regular, fill: C.ink2 });
  return { svg: K.callout(doc, n, x + 8, y - 4.5) + p.svg, height: p.height };
}

function done(doc, W, H, body, { section, folio, id, pad = 48 }, title) {
  const sheet = K.sheet(doc, W, H, { head: pad < 40 ? 'Plates' : HEAD, section, folio, id, pad });
  return doc.render({ width: W, height: H, body: sheet + body, title });
}

/* ---------- index sheet ---------- */
const INDEX = [
  ['I', 'RootPilot', 'AIOps observability · flagship'],
  ['II', 'MockMate', 'AI interview platform'],
  ['III', 'Sagevault', 'Knowledge management · RAG'],
  ['IV', 'raglean', 'RAG infrastructure'],
  ['V', 'Anemia-Sense', 'Explainable ML · healthcare'],
  ['VI', 'RepGuard', 'Wearable · on-device ML'],
  ['VII', 'NoteVault VAPT', 'Application security'],
];
function header() {
  const doc = setup();
  const f = K.faces();
  const W = 720, X = 48, R = 672;
  let s = K.opener(doc, { y: 124, mark: '§3', title: 'Projects' });
  s += K.body(doc, 'Seven plates, from AI infrastructure to application security. Each figure is drawn from the project’s own documentation: a schematic, never a screenshot.', { x: X, y: 168, width: 540, size: 15 }).svg;
  const top = 246;
  s += K.label(doc, 'Plate', { x: X, y: top, size: 9 }).svg + K.label(doc, 'Project', { x: X + 64, y: top, size: 9 }).svg + K.label(doc, 'Field', { x: R, y: top, size: 9, anchor: 'end' }).svg;
  s += `<line x1="${X}" y1="${top + 10}" x2="${R}" y2="${top + 10}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  INDEX.forEach(([n, name, field], i) => {
    const y = top + 46 + i * 38;
    const a = doc.text(n, { x: X, y, size: 17, face: f.serif, fill: C.accent });
    const b = K.serif(doc, name, { x: X + 64, y, size: 21, tracking: -0.015 });
    const c = K.label(doc, field, { x: R, y: y - 1, size: 9.5, anchor: 'end', fill: C.ink2 });
    s += `<g class="up" style="animation-delay:${fx(0.05 + i * 0.06)}s">${a.svg}${b.svg}${K.leader(X + 64 + b.width + 12, c.x - 12, y - 4)}${c.svg}</g>`;
  });
  const H = top + 46 + 6 * 38 + 70;
  return done(doc, W, H, s, { section: '§3 · Projects', folio: '3', id: 'ph' },
    'Projects: seven plates. I RootPilot, AIOps observability (flagship). II MockMate, AI interview platform. III Sagevault, knowledge management with RAG. IV raglean, RAG infrastructure. V Anemia-Sense, explainable ML for healthcare. VI RepGuard, wearable on-device ML. VII NoteVault VAPT, application security.');
}

/* ---------- Plate I: RootPilot ---------- */
function rand(seed) {
  let t = seed;
  return () => { t = (t * 1664525 + 1013904223) % 4294967296; return t / 4294967296; };
}
function rootpilot() {
  const doc = setup();
  const f = K.faces();
  const W = 720, X = 48, R = 672;
  let s = '';
  const h = plateHead(doc, {
    x: X, y: 96, w: 600, num: 'I', kicker: 'Flagship · AIOps observability', name: 'RootPilot', size: 46, repo: 'RootPilot', right: R,
    desc: 'An AIOps observability platform. Live telemetry arrives over RabbitMQ, a rolling Z-score window flags anomalies, incidents are tracked, and a Gemini copilot answers root-cause questions in plain language.',
  });
  s += h.svg;

  /* Fig I.1: the detector */
  const fy = h.bottom + 30;
  const fh = 178;
  s += fig(doc, X, fy, R - X, fh, 'Fig. I.1 — rolling Z-score detection · schematic');
  const cx0 = X + 24, cx1 = R - 150, cy0 = fy + 26, cy1 = fy + fh - 34;
  const N = 64;
  const rnd = rand(7);
  const vals = [];
  for (let i = 0; i < N; i++) vals.push(0.56 + 0.11 * Math.sin(i / 4.2) + (rnd() - 0.5) * 0.2);
  const SP = 47;
  vals[SP] = 0.08; // the spike (drawn upward: small value = high on screen)
  const px = (i) => cx0 + ((cx1 - cx0) * i) / (N - 1);
  const py = (v) => cy0 + (cy1 - cy0) * v;
  // rolling band from the previous 30 points (spike excluded from its own baseline)
  const up = [], lo = [];
  for (let i = 0; i < N; i++) {
    const win = vals.slice(Math.max(0, i - 30), i).filter((_, k) => Math.max(0, i - 30) + k !== SP);
    const w2 = win.length ? win : [vals[0]];
    const m = w2.reduce((a, b) => a + b, 0) / w2.length;
    const sd = Math.sqrt(w2.reduce((a, b) => a + (b - m) ** 2, 0) / w2.length) || 0.05;
    up.push([px(i), py(Math.max(0.02, m - 2.6 * sd))]);
    lo.push([px(i), py(Math.min(0.98, m + 2.6 * sd))]);
  }
  const band = 'M' + up.slice(4).map((p) => p.map((n) => fx(n)).join(' ')).join('L') + 'L' + lo.slice(4).reverse().map((p) => p.map((n) => fx(n)).join(' ')).join('L') + 'Z';
  s += `<path d="${band}" fill="url(#ht)" stroke="${C.ink4}" stroke-width=".7"/>`;
  const line = vals.map((v, i) => `${i ? 'L' : 'M'}${fx(px(i))} ${fx(py(v))}`).join('');
  s += `<path class="draw" pathLength="1" d="${line}" stroke="${C.lilac}" stroke-width="1.4" stroke-linejoin="round"/>`;
  // window bracket
  const wx0 = px(SP - 30), wx1 = px(SP - 1), wy = cy1 + 14;
  s += `<path d="M${fx(wx0)} ${wy - 5}V${wy}H${fx(wx1)}V${wy - 5}" stroke="${C.ink3}" stroke-width=".9"/>`;
  s += K.label(doc, '30-point window', { x: (wx0 + wx1) / 2, y: wy + 12, size: 8, anchor: 'middle', tracking: 0.06 }).svg;
  // the anomaly
  const ax = px(SP), ay = py(vals[SP]);
  s += `<circle cx="${fx(ax)}" cy="${fx(ay)}" r="9" stroke="${C.accent}" stroke-width="1.4"/><circle cx="${fx(ax)}" cy="${fx(ay)}" r="2.6" fill="${C.accent}"/>`;
  s += K.arrow(ax + 12, ay + 2, cx1 + 34, ay + 2, { color: C.accent, sw: 1 });
  s += K.label(doc, 'Outside band', { x: cx1 + 40, y: ay - 2, size: 8.5, fill: C.accent, tracking: 0.06 }).svg;
  s += K.label(doc, '→ incident', { x: cx1 + 40, y: ay + 12, size: 8.5, fill: C.accent, tracking: 0.06 }).svg;
  s += K.label(doc, 'Telemetry', { x: cx0, y: fy + 16, size: 8, tracking: 0.06 }).svg;
  s += `<rect x="${cx1 + 40}" y="${cy1 - 24}" width="14" height="9" fill="url(#ht)" stroke="${C.ink4}" stroke-width=".7"/>`;
  s += K.label(doc, 'Rolling band', { x: cx1 + 60, y: cy1 - 16, size: 8, tracking: 0.06 }).svg;

  /* Fig I.2: the pipeline */
  const py0 = fy + fh + 44;
  const ph = 132;
  s += fig(doc, X, py0, R - X, ph, 'Fig. I.2 — services and data flow · schematic');
  const boxes = [
    ['simulator', 'Spring Boot'],
    ['RabbitMQ', 'telemetry'],
    ['Z-score', '30-pt window'],
    ['incidents', 'Postgres · Redis'],
    ['copilot', 'Gemini'],
  ];
  const bw = 100, gap = (R - X - 40 - 5 * bw) / 4, by = py0 + 22, bh = 42;
  const pathD = [];
  boxes.forEach(([t, sub], i) => {
    const bx = X + 20 + i * (bw + gap);
    s += K.box(doc, bx, by, bw, bh, t, { sub, hot: i === 4 });
    if (i < 4) s += K.arrow(bx + bw + 4, by + bh / 2, bx + bw + gap - 6, by + bh / 2);
    pathD.push(`${i ? 'L' : 'M'}${fx(bx + bw / 2)} ${by + bh / 2}`);
  });
  doc.defs.push(`<path id="rpPath" d="${pathD.join('')}"/>`);
  s += K.packet('rpPath', { dur: 4.2 });
  // dashboard strip
  const dy = by + bh + 26;
  s += `<rect x="${X + 20}" y="${dy}" width="${R - X - 40}" height="26" fill="${C.bg}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  s += doc.text('React / TypeScript dashboard · React Flow service topology', { x: (X + R) / 2, y: dy + 17, size: 10.5, face: f.mono, fill: C.ink, anchor: 'middle' }).svg;
  [3, 4].forEach((i) => {
    const bx = X + 20 + i * (bw + gap) + bw / 2;
    s += `<line x1="${fx(bx)}" y1="${by + bh + 4}" x2="${fx(bx)}" y2="${dy - 2}" stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 3"/>`;
  });
  [[2, 1], [3, 2], [4, 3]].forEach(([i, n]) => { s += K.callout(doc, n, X + 20 + i * (bw + gap) + bw - 2, by - 1); });

  /* notes */
  const ny = py0 + ph + 52;
  const cw = (R - X) / 3;
  const notes = [
    'A rolling 30-point Z-score window flags anomalies in live telemetry.',
    'Incidents persist to PostgreSQL with a Redis cache that falls back to the database on failure.',
    'The copilot answers with incident context injected, behind a JWT-secured REST API.',
  ];
  let nh = 0;
  notes.forEach((t, i) => { const n = note(doc, i + 1, t, X + i * cw, ny, cw - 16); s += n.svg; nh = Math.max(nh, n.height); });
  const by2 = ny + nh + 12;
  s += `<line x1="${X}" y1="${by2}" x2="${R}" y2="${by2}" stroke="${C.ink4}" stroke-width=".8"/>`;
  const b = builtWith(doc, X, by2 + 16, R - X, ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'RabbitMQ', 'React', 'TypeScript', 'Gemini']);
  s += b.svg;
  const H = by2 + 16 + b.height + 52;
  return done(doc, W, H, s, { section: 'Plate I · RootPilot', folio: 'Plate I', id: 'p1' },
    'Plate I, RootPilot, the flagship: an AIOps observability platform. Live telemetry arrives over RabbitMQ, a rolling 30-point Z-score window flags anomalies, incidents persist to PostgreSQL with a Redis cache, and a Gemini copilot answers root-cause questions behind a JWT-secured API. React/TypeScript dashboard with a React Flow service topology. Built with Java 21, Spring Boot, PostgreSQL, Redis, RabbitMQ, React, TypeScript and Gemini.');
}

/* ---------- half plates (II, III) ---------- */
const HW = 360, HX = 24, HR = 336, HH = 706;

function mockmate() {
  const doc = setup();
  let s = '';
  const h = plateHead(doc, {
    x: HX, y: 86, w: HR - HX, num: 'II', kicker: 'AI interviews', name: 'MockMate', size: 34, descSize: 14,
    desc: 'Role-specific questions from Gemini, recorded video answers, and AI-scored feedback on content and communication.',
  });
  s += h.svg;
  const fy = h.bottom + 26, fh = 344;
  s += fig(doc, HX, fy, HR - HX, fh, 'Fig. II — interview loop · schematic');
  const steps = [
    ['Gemini', 'role-specific questions'],
    ['MediaRecorder', 'video answer, in-browser'],
    ['AWS S3', 'recording upload'],
    ['Vertex AI', 'transcribe and score'],
  ];
  const bx = HX + 18, bw = 128, bh = 34;
  steps.forEach(([t, sub], i) => {
    const y = fy + 20 + i * 52;
    s += K.box(doc, bx, y, bw, bh, t, { hot: i === 3 });
    s += K.label(doc, sub, { x: bx + bw + 16, y: y + bh / 2 + 3, size: 8.5, tracking: 0.04, fill: C.ink2 }).svg;
    if (i < 3) s += K.arrow(bx + bw / 2, y + bh + 4, bx + bw / 2, y + 52 - 4);
  });
  // structured feedback: two scales (ranges only, no values)
  const ry = fy + 20 + 4 * 52 + 6;
  s += K.label(doc, 'Structured feedback (JSON)', { x: bx, y: ry, size: 8.5, fill: C.accent }).svg;
  const scale = (y, lab, n, max) => {
    let o = K.label(doc, lab, { x: bx, y, size: 8, tracking: 0.05 }).svg;
    o += K.ruler(bx, y + 16, HR - HX - 36, n);
    o += K.label(doc, '0', { x: bx, y: y + 28, size: 7.5, anchor: 'middle' }).svg + K.label(doc, max, { x: HR - 18, y: y + 28, size: 7.5, anchor: 'middle' }).svg;
    return o;
  };
  s += scale(ry + 18, 'Content · per question and overall', 10, '100');
  s += scale(ry + 58, 'Communication', 10, '10');
  const b = builtWith(doc, HX, fy + fh + 34, HR - HX, ['FastAPI', 'React', 'MongoDB', 'Gemini', 'Vertex AI', 'AWS S3', 'JWT']);
  s += b.svg;
  return done(doc, HW, HH, s, { section: 'II · MockMate', folio: 'Plate II', id: 'p2', pad: 24 },
    'Plate II, MockMate: AI mock interviews. Gemini generates role-specific questions, candidates record video answers in the browser, recordings upload to AWS S3, and Vertex AI transcribes and scores them: content 0 to 100 per question and overall, communication 0 to 10. Built with FastAPI, React, MongoDB, Gemini, Vertex AI, AWS S3 and JWT.');
}

function sagevault() {
  const doc = setup();
  const f = K.faces();
  let s = '';
  const h = plateHead(doc, {
    x: HX, y: 86, w: HR - HX, num: 'III', kicker: 'Knowledge · RAG', name: 'Sagevault', size: 34, descSize: 14,
    desc: 'Answers questions over uploaded documents with grounded RAG retrieval, so every answer comes from real source text.',
  });
  s += h.svg;
  const fy = h.bottom + 26, fh = 344;
  s += fig(doc, HX, fy, HR - HX, fh, 'Fig. III — grounded retrieval · schematic');
  // documents
  const dx = HX + 22, dy = fy + 22;
  for (let i = 2; i >= 0; i--) {
    const x = dx + i * 7, y = dy + i * 6;
    s += `<path d="M${x} ${y}h30l9 9v38h-39z" fill="${C.bg}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
    if (!i) for (let k = 0; k < 4; k++) s += `<line x1="${x + 6}" y1="${y + 16 + k * 7}" x2="${x + 32}" y2="${y + 16 + k * 7}" stroke="${C.ink3}" stroke-width="1"/>`;
  }
  s += K.label(doc, 'Uploads', { x: dx, y: dy + 74, size: 8 }).svg;
  s += K.arrow(dx + 54, dy + 26, dx + 78, dy + 26);
  s += K.box(doc, dx + 84, dy + 8, 112, 36, 'chunk · embed');
  s += K.arrow(dx + 202, dy + 26, dx + 222, dy + 26);
  // FAISS index as a dot lattice
  const gx = dx + 232, gy = dy + 14;
  const hot = new Set([5, 11, 14]);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const k = r * 4 + c;
    s += `<circle cx="${gx + c * 13}" cy="${gy + r * 13}" r="${hot.has(k) ? 3.6 : 2.6}" fill="${hot.has(k) ? C.accent : C.ink3}"/>`;
  }
  s += K.label(doc, 'FAISS', { x: gx + 20, y: gy - 10, size: 8, anchor: 'middle' }).svg;
  // query in, top-k out
  const qy = fy + 128;
  s += K.box(doc, dx, qy, 80, 32, 'query');
  s += `<path d="M${dx + 84} ${qy + 16}H${gx + 13}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  s += K.arrow(gx + 13, qy + 16, gx + 13, gy + 48, { head: 6 });
  s += `<path d="M${gx + 32} ${gy + 48}V${qy + 64}H${dx + 200}" stroke="${C.accent}" stroke-width="1.1" stroke-dasharray="3 3"/>`;
  s += K.label(doc, 'top-k', { x: gx + 26, y: qy + 44, size: 8, fill: C.accent, tracking: 0.04, anchor: 'end' }).svg;
  s += K.box(doc, dx + 88, qy + 48, 108, 32, 'Gemini', { hot: true });
  s += K.arrow(dx + 142, qy + 84, dx + 142, qy + 104);
  // grounded answer with citation marks
  const ay = qy + 110;
  s += `<rect x="${dx}" y="${ay}" width="${HR - HX - 44}" height="62" fill="${C.bg}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  const lines = [[0.86, '1'], [0.7, '2'], [0.48, '']];
  lines.forEach(([w, c], i) => {
    const lw = (HR - HX - 80) * w;
    s += `<rect x="${dx + 14}" y="${ay + 14 + i * 14}" width="${fx(lw)}" height="5" rx="2.5" fill="${C.ink4}"/>`;
    if (c) s += doc.text(`[${c}]`, { x: dx + 20 + lw, y: ay + 21 + i * 14, size: 9, face: f.mono, fill: C.accent }).svg;
  });
  s += K.label(doc, 'Answer, cited to source', { x: dx, y: ay + 80, size: 8 }).svg;
  const b = builtWith(doc, HX, fy + fh + 34, HR - HX, ['React', 'Node / Express', 'MongoDB', 'LangChain', 'FAISS', 'Gemini', 'JWT']);
  s += b.svg;
  return done(doc, HW, HH, s, { section: 'III · Sagevault', folio: 'Plate III', id: 'p3', pad: 24 },
    'Plate III, Sagevault: a knowledge platform with grounded RAG retrieval. Uploaded documents are chunked, embedded and indexed in FAISS; at query time the most relevant chunks are retrieved and passed to Gemini so every answer is grounded in source text. Built with React, Node/Express, MongoDB, LangChain, FAISS, Gemini and JWT.');
}

/* ---------- Plate IV: raglean ---------- */
function raglean() {
  const doc = setup();
  const f = K.faces();
  const W = 720, X = 48, R = 672;
  let s = '';
  const h = plateHead(doc, {
    x: X, y: 96, w: 600, num: 'IV', kicker: 'RAG infrastructure', name: 'raglean', size: 42, repo: 'raglean', right: R,
    desc: 'A proxy between an application and its LLM provider: a semantic cache keyed on query embeddings, complexity-based model routing, and context compression before generation.',
  });
  s += h.svg;
  const fy = h.bottom + 30, fh = 222;
  const FW = 380;
  s += fig(doc, X, fy, FW, fh, 'Fig. IV.1 — request path · schematic');
  // request path
  const x0 = X + 18;
  s += K.box(doc, x0, fy + 22, 82, 34, 'request');
  s += K.arrow(x0 + 86, fy + 39, x0 + 112, fy + 39);
  s += K.box(doc, x0 + 116, fy + 22, 118, 34, 'semantic cache');
  s += K.arrow(x0 + 238, fy + 39, x0 + 300, fy + 39, { color: C.accent });
  s += K.label(doc, 'hit', { x: x0 + 252, y: fy + 33, size: 8, fill: C.accent }).svg;
  s += K.box(doc, x0 + 304, fy + 22, 48, 34, 'reply', { hot: true, size: 9.5 });
  s += K.arrow(x0 + 175, fy + 60, x0 + 175, fy + 84);
  s += K.label(doc, 'miss', { x: x0 + 182, y: fy + 76, size: 8 }).svg;
  s += K.box(doc, x0 + 116, fy + 88, 118, 34, 'route');
  s += K.label(doc, 'complexity score', { x: x0 + 240, y: fy + 108, size: 8, tracking: 0.04 }).svg;
  s += K.arrow(x0 + 175, fy + 126, x0 + 175, fy + 146);
  s += K.box(doc, x0 + 116, fy + 150, 118, 34, 'compress');
  s += K.label(doc, 'token budget', { x: x0 + 175, y: fy + 200, size: 8, tracking: 0.04, anchor: 'middle' }).svg;
  s += K.arrow(x0 + 112, fy + 167, x0 + 50, fy + 167);
  s += K.arrow(x0 + 238, fy + 167, x0 + 300, fy + 167);
  s += K.label(doc, 'simple', { x: x0 + 2, y: fy + 162, size: 8 }).svg + K.label(doc, 'cheap tier', { x: x0 + 2, y: fy + 196, size: 8, fill: C.ink }).svg;
  s += K.label(doc, 'hard', { x: x0 + 306, y: fy + 162, size: 8 }).svg + K.label(doc, 'premium', { x: x0 + 306, y: fy + 196, size: 8, fill: C.ink }).svg;
  s += `<circle cx="${x0 + 34}" cy="${fy + 178}" r="3" fill="${C.ink}"/><circle cx="${x0 + 322}" cy="${fy + 178}" r="3" fill="${C.ink}"/>`;

  // results
  const RX = X + FW + 24, RW = R - RX;
  s += fig(doc, RX, fy, RW, fh, 'Fig. IV.2 — reported benchmark');
  const bar = (y, lab, pct, big) => {
    let o = K.label(doc, lab, { x: RX + 16, y, size: 8.5, fill: C.ink }).svg;
    const bw = RW - 32;
    o += `<rect x="${RX + 16}" y="${y + 9}" width="${bw}" height="10" fill="url(#ht)" stroke="${C.ink3}" stroke-width=".7"/>`;
    o += `<rect class="grow" x="${RX + 16}" y="${y + 24}" width="${fx(bw * pct)}" height="10" fill="${C.accent}"/>`;
    o += K.label(doc, 'baseline', { x: RX + 16 + bw, y: y + 17.5, size: 7, anchor: 'end', fill: C.ink3 }).svg;
    o += K.serif(doc, big, { x: RX + 16 + bw * pct + 8, y: y + 35, size: 15, fill: C.accent }).svg;
    return o;
  };
  s += bar(fy + 24, 'Simulated cost', 0.09, '−91%');
  s += bar(fy + 74, 'Latency', 0.29, '−71%');
  const nb = doc.para('27-query benchmark against a simulated provider; answer-F1 within noise of the baseline. Cache hit rate reached 96% on a 500-request Zipfian workload.', { x: RX + 16, y: fy + 140, width: RW - 32, size: 10.5, lineHeight: 15, face: f.regular, fill: C.ink2 });
  s += nb.svg;

  const by2 = fy + fh + 42;
  const b = builtWith(doc, X, by2, R - X, ['Python', 'FastAPI', 'FAISS', 'Streamlit', 'scikit-learn', 'Sentence Transformers', 'Pydantic']);
  s += b.svg;
  const H = by2 + b.height + 56;
  return done(doc, W, H, s, { section: 'Plate IV · raglean', folio: 'Plate IV', id: 'p4' },
    'Plate IV, raglean: a RAG cost and latency layer. Requests hit a semantic cache keyed on query embeddings; misses are compressed to a token budget and routed by complexity to a cheap or premium model tier. Reported on a 27-query benchmark against a simulated provider: 91% lower cost and 71% lower latency, with answer-F1 within noise of the baseline; 96% cache hit rate on a 500-request Zipfian workload. Built with Python, FastAPI, FAISS, Streamlit, scikit-learn, Sentence Transformers and Pydantic.');
}

/* ---------- Plates V and VI share a row: same scale, same height ---------- */
const RH = 690;

function anemia() {
  const doc = setup();
  const f = K.faces();
  const W = 420, X = 24, R = 396;
  let s = '';
  const h = plateHead(doc, {
    x: X, y: 86, w: R - X, num: 'V', kicker: 'Explainable ML', name: 'Anemia-Sense', size: 34, descSize: 14,
    desc: 'Classifies anemia type from a 14-feature CBC panel across 9 diagnostic classes, with a SHAP explanation for every prediction.',
  });
  s += h.svg;
  const fy = h.bottom + 26, fh = 310;
  s += fig(doc, X, fy, R - X, fh, 'Fig. V — from audit to explanation · schematic');
  const x0 = X + 18, iw = R - X - 36;
  // 1. data audit
  s += K.callout(doc, 1, x0 + 8, fy + 24);
  s += K.label(doc, 'Data-quality audit', { x: x0 + 24, y: fy + 28, size: 8.5, fill: C.ink }).svg;
  s += `<rect x="${x0}" y="${fy + 40}" width="${iw}" height="12" fill="url(#ht)" stroke="${C.ink3}" stroke-width=".7"/>`;
  s += `<rect class="grow" x="${x0}" y="${fy + 56}" width="${fx(iw * 1200 / 1281)}" height="12" fill="${C.lilac}"/>`;
  s += K.label(doc, '1,281 records', { x: x0 + iw - 4, y: fy + 49.5, size: 7.5, anchor: 'end', fill: C.ink2 }).svg;
  s += K.label(doc, '1,200 kept', { x: x0 + iw * 1200 / 1281 - 4, y: fy + 65.5, size: 7.5, anchor: 'end', fill: C.bg }).svg;
  s += K.label(doc, 'duplicates · implausible values · leakage check', { x: x0, y: fy + 84, size: 7.5, tracking: 0.04 }).svg;
  // 2. model selection
  s += K.callout(doc, 2, x0 + 8, fy + 112);
  s += K.label(doc, '5 candidates · stratified CV', { x: x0 + 24, y: fy + 116, size: 8.5, fill: C.ink }).svg;
  const mw = (iw - 4 * 8) / 5;
  for (let i = 0; i < 5; i++) {
    const on = i === 2;
    s += `<rect x="${fx(x0 + i * (mw + 8))}" y="${fy + 128}" width="${fx(mw)}" height="26" fill="${on ? C.accentSoft : C.bg}" stroke="${on ? C.accent : C.ink3}" stroke-width="${on ? 1.2 : 0.8}"/>`;
  }
  s += doc.text('Gradient Boosting', { x: x0 + 2 * (mw + 8) + mw / 2, y: fy + 172, size: 9, face: f.mono, fill: C.accent, anchor: 'middle' }).svg;
  // 3. classes and SHAP
  s += K.callout(doc, 3, x0 + 8, fy + 200);
  s += K.label(doc, '9 classes · SHAP per prediction', { x: x0 + 24, y: fy + 204, size: 8.5, fill: C.ink }).svg;
  for (let i = 0; i < 9; i++) s += `<rect x="${x0 + i * 15}" y="${fy + 218}" width="11" height="11" fill="${i === 3 ? C.accent : 'none'}" stroke="${i === 3 ? C.accent : C.ink3}" stroke-width=".8"/>`;
  const shap = [0.8, -0.45, 0.55, 0.3, -0.2];
  const sx = x0 + 230;
  s += `<line x1="${sx}" y1="${fy + 214}" x2="${sx}" y2="${fy + 274}" stroke="${C.ink3}" stroke-width=".8"/>`;
  shap.forEach((v, i) => {
    const w = Math.abs(v) * 60;
    s += `<rect x="${fx(v > 0 ? sx : sx - w)}" y="${fy + 217 + i * 11}" width="${fx(w)}" height="7" fill="${v > 0 ? C.accent : C.ink3}"/>`;
  });
  s += K.label(doc, 'illustrative', { x: sx, y: fy + 292, size: 7, anchor: 'middle', fill: C.ink3 }).svg;
  // metrics
  const my = fy + 250;
  s += K.serif(doc, '99.6%', { x: x0, y: my + 14, size: 22, fill: C.ink }).svg;
  s += K.label(doc, 'held-out accuracy', { x: x0, y: my + 30, size: 7.5 }).svg;
  s += K.serif(doc, '99.5%', { x: x0 + 104, y: my + 14, size: 22, fill: C.ink }).svg;
  s += K.label(doc, 'macro-F1', { x: x0 + 104, y: my + 30, size: 7.5 }).svg;
  const b = builtWith(doc, X, fy + fh + 34, R - X, ['Python', 'scikit-learn', 'Flask', 'SHAP', 'pytest']);
  s += b.svg;
  return done(doc, W, RH, s, { section: 'V · Anemia-Sense', folio: 'Plate V', id: 'p5', pad: 24 },
    'Plate V, Anemia-Sense: classifies anemia type from a 14-feature CBC panel across 9 diagnostic classes, with a SHAP explanation for every prediction. Data audited from 1,281 to 1,200 records; a tuned Gradient Boosting model chosen from 5 candidates by stratified cross-validation; 99.6% held-out accuracy and 99.5% macro-F1. A machine-learning project, not a diagnostic tool. Built with Python, scikit-learn, Flask, SHAP and pytest.');
}

function repguard() {
  const doc = setup();
  const f = K.faces();
  const W = 294, X = 22, R = 272;
  let s = '';
  const h = plateHead(doc, {
    x: X, y: 86, w: R - X, num: 'VI', kicker: 'On-device ML', name: 'RepGuard', size: 34, descSize: 14,
    desc: 'A forearm wearable that flags bad gym form on every rep, with no ML runtime on the chip.',
  });
  s += h.svg;
  const fy = h.bottom + 26, fh = 310;
  s += fig(doc, X, fy, R - X, fh, 'Fig. VI — rep to verdict · schematic');
  const x0 = X + 16, iw = R - X - 32;
  // gyro trace with rep brackets
  s += K.label(doc, 'Gyroscope · 50 Hz', { x: x0, y: fy + 22, size: 8, fill: C.ink }).svg;
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const v = Math.sin(t * Math.PI * 6) * 15 * (0.75 + 0.25 * Math.sin(t * 9)) + Math.sin(t * 47) * 2.2;
    d += `${i ? 'L' : 'M'}${fx(x0 + t * iw)} ${fx(fy + 56 + v)}`;
  }
  s += `<path class="draw" pathLength="1" d="${d}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  for (let r = 0; r < 3; r++) {
    const a = x0 + (iw / 3) * r + 3, b2 = x0 + (iw / 3) * (r + 1) - 3;
    s += `<path d="M${fx(a)} ${fy + 82}v5H${fx(b2)}v-5" stroke="${C.accent}" stroke-width=".9"/>`;
  }
  s += K.label(doc, 'Reps, segmented by a debounce state machine', { x: x0, y: fy + 101, size: 7, tracking: 0.02, fill: C.accent }).svg;
  // features -> forest -> C
  s += K.box(doc, x0, fy + 116, iw, 28, '12 features per rep');
  s += K.arrow(x0 + iw / 2, fy + 148, x0 + iw / 2, fy + 164);
  const cy = fy + 168;
  s += `<rect x="${x0}" y="${cy}" width="${iw}" height="56" rx="6" fill="#0E0915" stroke="${C.ink4}" stroke-width=".8"/>`;
  const code = ['// Random Forest, exported to C', 'if (f[k] < t) { … } else { … }', '// no ML runtime on the ESP32'];
  code.forEach((ln, i) => { s += doc.text(ln, { x: x0 + 10, y: cy + 17 + i * 15, size: 8.6, face: f.mono, fill: i === 1 ? C.ink : C.ink3 }).svg; });
  // LED blink code
  const ly = cy + 76;
  s += K.label(doc, 'LED blink code', { x: x0, y: ly, size: 8, fill: C.ink }).svg;
  const led = (x, y, n, lab) => {
    let o = '';
    for (let i = 0; i < n; i++) o += `<circle cx="${x + i * 13}" cy="${y}" r="4.5" fill="${C.accent}"/><circle cx="${x + i * 13}" cy="${y}" r="7.5" stroke="${C.accent}" stroke-width=".7" opacity=".6"/>`;
    return o + K.label(doc, lab, { x: x + 34, y: y + 3, size: 8, tracking: 0.04 }).svg;
  };
  s += led(x0 + 6, ly + 16, 1, 'correct') + led(x0 + iw / 2 + 4, ly + 16, 2, 'incorrect');
  s += K.label(doc, 'Results stream over TCP to a browser dashboard', { x: x0, y: ly + 48, size: 7, tracking: 0.02 }).svg;
  const b = builtWith(doc, X, fy + fh + 34, R - X, ['ESP32', 'MPU6050', 'C / C++', 'scikit-learn', 'Flask']);
  s += b.svg;
  return done(doc, W, RH, s, { section: 'VI · RepGuard', folio: 'Plate VI', id: 'p6', pad: 22 },
    'Plate VI, RepGuard: a forearm wearable that flags bad gym form per rep. 50 Hz gyroscope data is segmented into reps, 12 features per rep feed a Random Forest exported to C if/else logic, so the ESP32 runs with no ML runtime; an LED blinks once for correct form and twice for incorrect. Built with ESP32, MPU6050, C/C++, scikit-learn and Flask.');
}

/* ---------- Plate VII: NoteVault VAPT ---------- */
function notevault() {
  const doc = setup();
  const f = K.faces();
  const W = 720, X = 48, R = 672;
  let s = '';
  const h = plateHead(doc, {
    x: X, y: 96, w: 600, num: 'VII', kicker: 'Application security · VAPT', name: 'NoteVault VAPT', size: 42, repo: 'notevault-vapt-assessment', right: R,
    desc: 'A black-box penetration test of a purpose-built web app: 10 findings with proof-of-concept exploits and CVSS 3.1 scores, then a remediated build retested against every critical and high finding.',
  });
  s += h.svg;
  const fy = h.bottom + 30, fh = 226;
  const TW = 400;
  s += fig(doc, X, fy, TW, fh, 'Fig. VII.1 — findings register, excerpt');
  const cols = [X + 16, X + 44, X + 262, X + 318];
  const hy = fy + 26;
  ['#', 'Finding', 'PoC', 'Status'].forEach((t, i) => { s += K.label(doc, t, { x: cols[i], y: hy, size: 8 }).svg; });
  s += `<line x1="${X + 14}" y1="${hy + 8}" x2="${X + TW - 14}" y2="${hy + 8}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  const rows = ['SQL injection', 'Stored XSS', 'IDOR', 'Plaintext password storage', 'Hardcoded JWT secret'];
  rows.forEach((t, i) => {
    const y = hy + 30 + i * 28;
    s += doc.text(String(i + 1).padStart(2, '0'), { x: cols[0], y, size: 10, face: f.mono, fill: C.ink3 }).svg;
    s += doc.text(t, { x: cols[1], y, size: 13, face: f.regular, fill: C.ink }).svg;
    s += `<path d="M${cols[2] + 2} ${y - 4}l3.5 3.5 7-8" stroke="${C.ink}" stroke-width="1.3" fill="none"/>`;
    s += `<g transform="rotate(-4 ${cols[3] + 28} ${y - 4})"><rect x="${cols[3]}" y="${y - 13}" width="56" height="17" rx="2" stroke="${C.green}" stroke-width="1.1"/>${doc.text('FIXED', { x: cols[3] + 28, y: y - 1, size: 9, face: f.mono, fill: C.green, anchor: 'middle', tracking: 0.12 }).svg}</g>`;
    s += `<line x1="${X + 14}" y1="${y + 10}" x2="${X + TW - 14}" y2="${y + 10}" stroke="${C.rule}"/>`;
  });
  s += K.label(doc, '+ 5 more in the report', { x: cols[1], y: hy + 30 + 5 * 28 - 2, size: 8.5 }).svg;

  // lifecycle + stamp
  const LX = X + TW + 24, LW = R - LX;
  s += fig(doc, LX, fy, LW, fh, 'Fig. VII.2 — engagement lifecycle');
  const ccx = LX + LW / 2 - 4, ccy = fy + 104, rr = 58;
  const stages = ['scope', 'exploit', 'report', 'fix', 'retest'];
  stages.forEach((t, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / 5;
    const x = ccx + rr * Math.cos(a), y = ccy + rr * Math.sin(a);
    // arc to next stage
    const m1 = a + 0.32, m2 = a2 - 0.32;
    const p1 = [ccx + rr * Math.cos(m1), ccy + rr * Math.sin(m1)], p2 = [ccx + rr * Math.cos(m2), ccy + rr * Math.sin(m2)];
    s += `<path d="M${fx(p1[0])} ${fx(p1[1])}A${rr} ${rr} 0 0 1 ${fx(p2[0])} ${fx(p2[1])}" stroke="${C.ink3}" stroke-width=".9"/>`;
    const ta = m2 + Math.PI / 2;
    s += `<path d="M${fx(p2[0] - 5 * Math.cos(ta - 0.5))} ${fx(p2[1] - 5 * Math.sin(ta - 0.5))}L${fx(p2[0])} ${fx(p2[1])}L${fx(p2[0] - 5 * Math.cos(ta + 0.5))} ${fx(p2[1] - 5 * Math.sin(ta + 0.5))}" stroke="${C.ink3}" stroke-width=".9"/>`;
    const last = i === 4;
    s += `<circle cx="${fx(x)}" cy="${fx(y)}" r="4" fill="${last ? C.accent : C.ink}"/>`;
    const lx = x + (Math.cos(a) >= 0.2 ? 8 : Math.cos(a) <= -0.2 ? -8 : 0);
    const ly = y + (Math.sin(a) < -0.5 ? -9 : Math.sin(a) > 0.5 ? 17 : 4);
    s += K.label(doc, t, { x: lx, y: ly, size: 8.5, fill: last ? C.accent : C.ink, anchor: Math.cos(a) >= 0.2 ? 'start' : Math.cos(a) <= -0.2 ? 'end' : 'middle' }).svg;
  });
  s += K.stamp(doc, {
    cx: ccx, cy: ccy, r: 40, text: 'RETESTED · AUTOMATED · ', id: 'nvs', rotate: -10, spin: false,
    center: doc.text('100%', { x: ccx, y: ccy + 4, size: 15, face: f.serif, fill: C.accent, anchor: 'middle' }).svg + K.label(doc, 'crit/high', { x: ccx, y: ccy + 15, size: 6.5, anchor: 'middle', fill: C.accent }).svg,
  });

  // metric line
  const my = fy + fh + 54;
  const metrics = [['10', 'findings, each with PoC and CVSS 3.1 vector'], ['100%', 'critical and high closed, retested by script'], ['~73%', 'aggregate CVSS risk removed']];
  const cw = (R - X) / 3;
  metrics.forEach(([n, l], i) => {
    const x = X + i * cw;
    s += K.serif(doc, n, { x, y: my, size: 26, fill: i === 1 ? C.accent : C.ink }).svg;
    s += doc.para(l, { x, y: my + 20, width: cw - 24, size: 11.5, lineHeight: 16, face: f.regular, fill: C.ink2 }).svg;
  });
  const by2 = my + 62;
  s += `<line x1="${X}" y1="${by2}" x2="${R}" y2="${by2}" stroke="${C.ink4}" stroke-width=".8"/>`;
  const b = builtWith(doc, X, by2 + 16, R - X, ['Node.js', 'Express', 'SQLite', 'Burp Suite', 'Postman', 'CVSS 3.1']);
  s += b.svg;
  const H = by2 + 16 + b.height + 52;
  return done(doc, W, H, s, { section: 'Plate VII · NoteVault', folio: 'Plate VII', id: 'p7' },
    'Plate VII, NoteVault VAPT: a black-box penetration test of a purpose-built Node.js/Express app. 10 findings, including SQL injection, stored XSS, IDOR, plaintext password storage and a hardcoded JWT secret, each documented with a proof of concept and a CVSS 3.1 vector. Every issue was fixed in a remediated build and an automated retest closed 100% of critical and high findings, about 73% of aggregate CVSS risk. Built with Node.js, Express, SQLite, Burp Suite, Postman and CVSS 3.1.');
}

module.exports = {
  'projects/header.svg': header,
  'projects/rootpilot.svg': rootpilot,
  'projects/mockmate.svg': mockmate,
  'projects/sagevault.svg': sagevault,
  'projects/raglean.svg': raglean,
  'projects/anemia-sense.svg': anemia,
  'projects/repguard.svg': repguard,
  'projects/notevault.svg': notevault,
};
