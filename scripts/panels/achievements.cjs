'use strict';
/** § 5 Honours: the AWS certificate as a seal, then a numbered list. */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const W = 720;
const X = 48;
const R = W - 48;

const ITEMS = [
  ['200+ DSA problems solved', 'Across Easy, Medium & Hard on LeetCode.', 'LeetCode'],
  ['4+ hackathons & challenges', 'Rapid-prototyping ML and web solutions end to end, under time pressure.', 'Hackathons'],
  ['Core Member, IEEE Computer Society', 'Led AI/ML sessions for 50+ members.', 'IEEE CS'],
  ['Public Relations Head, VIT Dance Team', 'Led event outreach, branding & publicity campaigns.', 'VIT'],
];
const ALSO = [
  ['Machine Learning', 'SmartBridge × Google · 2025'],
  ['Getting Started with Artificial Intelligence', 'IBM SkillsBuild · 2025'],
  ['Journey to Cloud: Envisioning Your Solution', 'IBM SkillsBuild · 2025'],
  ['Cyber Security — Industrial Training', 'Edu-versity (MSME) · 2023'],
  ['Pygame Workshop', 'ISTE graVITas’23 · 2023'],
];

function achievements() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  let s = K.opener(doc, { y: 124, mark: '§5', title: 'Honours' });

  /* certificate */
  const cy = 176;
  s += `<rect x="${X}" y="${cy}" width="${R - X}" height="168" fill="${C.bg2}" opacity=".6"/>`;
  s += `<rect x="${X + 0.5}" y="${cy + 0.5}" width="${R - X - 1}" height="167" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/><rect x="${X + 5.5}" y="${cy + 5.5}" width="${R - X - 11}" height="157" stroke="${C.ink}" stroke-width=".5"/>`;
  s += K.label(doc, 'Certification · 2026', { x: X + 28, y: cy + 38, size: 9.5, fill: C.accent, tracking: 0.12 }).svg;
  s += K.serif(doc, 'AWS Certified', { x: X + 27, y: cy + 82, size: 34, tracking: -0.02 }).svg;
  s += K.serif(doc, 'Cloud Practitioner', { x: X + 27, y: cy + 120, size: 34, tracking: -0.02, fill: C.ink2 }).svg;
  s += K.label(doc, 'Amazon Web Services · exam CLF-C02', { x: X + 28, y: cy + 146, size: 9, fill: C.ink2 }).svg;
  const sx = R - 92, sy = cy + 84;
  s += K.stamp(doc, {
    cx: sx, cy: sy, r: 60, text: 'AWS CERTIFIED · CLOUD PRACTITIONER · CLF-C02 · ', id: 'aws', rotate: 8, color: C.accent,
    center: K.serif(doc, '2026', { x: sx, y: sy + 8, size: 22, fill: C.accent, anchor: 'middle' }).svg,
  });

  /* numbered list */
  let y = cy + 168 + 50;
  ITEMS.forEach(([t, n, tag], i) => {
    let g = doc.text(String(i + 1), { x: X, y, size: 17, face: f.serif, fill: C.accent }).svg;
    g += K.serif(doc, t, { x: X + 30, y, size: 20, tracking: -0.012 }).svg;
    g += K.label(doc, tag, { x: R, y: y - 2, size: 9, anchor: 'end' }).svg;
    g += doc.text(n, { x: X + 30, y: y + 24, size: 14, face: f.regular, fill: C.ink2 }).svg;
    s += `<g class="up" style="animation-delay:${fx(0.15 + i * 0.08)}s">${g}</g>`;
    if (i < ITEMS.length - 1) s += `<line x1="${X + 30}" y1="${y + 42}" x2="${R}" y2="${y + 42}" stroke="${C.rule}"/>`;
    y += 70;
  });

  /* other certificates, set small like an appendix */
  y += 8;
  s += `<line x1="${X}" y1="${y - 22}" x2="${R}" y2="${y - 22}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  s += K.label(doc, 'Also certified', { x: X, y, size: 9, fill: C.ink }).svg;
  ALSO.forEach(([t, by], i) => {
    const yy = y + 26 + i * 22;
    const a = doc.text(t, { x: X, y: yy, size: 13, face: f.regular, fill: C.ink2 });
    const b = K.label(doc, by, { x: R, y: yy - 1, size: 8.5, anchor: 'end', tracking: 0.04 });
    s += a.svg + K.leader(X + a.width + 8, b.x - 8, yy - 4) + b.svg;
  });
  const H = y + 26 + ALSO.length * 22 + 40;
  const sheet = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: '§5 · Honours', folio: '5', id: 'h' });
  return doc.render({
    width: W, height: H, body: sheet + s,
    title: 'Honours. AWS Certified Cloud Practitioner (CLF-C02), 2026. 200+ DSA problems solved on LeetCode. 4+ hackathons and challenges. Core Member, IEEE Computer Society, led AI/ML sessions for 50+ members. Public Relations Head, VIT Dance Team. Also certified: Machine Learning (SmartBridge × Google, 2025); Getting Started with Artificial Intelligence and Journey to Cloud (IBM SkillsBuild, 2025); Cyber Security industrial training (Edu-versity, MSME, 2023); Pygame Workshop (ISTE graVITas’23, 2023).',
  });
}

module.exports = { 'achievements.svg': achievements };
