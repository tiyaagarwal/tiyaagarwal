'use strict';
/** § 2 Experience: a two-column logbook with a ruled margin. */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const W = 720;
const X = 48;
const R = W - 48;
const LX = 182; // double rule
const TX = 208; // entry column

const ROLES = [
  {
    dates: 'May — Jul 2026',
    place: 'Gurugram, Haryana',
    role: 'Software Engineering Intern',
    org: 'DeepFold Technologies',
    summary: 'API contract testing, JavaScript/SQL bug fixes and QA documentation across enterprise modules.',
    tags: ['JavaScript', 'SQL', 'REST APIs', 'Git', 'Agile'],
  },
  {
    dates: 'May — Jul 2025',
    place: 'Agra',
    role: 'Software & IT Solutions Intern',
    org: 'Elegant Soft Solutions & Services',
    summary: 'Data-integrity validation and reporting for a large-scale ERP (TallyPrime) migration.',
    tags: ['SQL', 'TallyPrime', 'ERP', 'Data validation'],
  },
];

function experience() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  let s = '';

  s += K.opener(doc, { y: 124, mark: '§2', title: 'Experience' });
  const intro = K.body(doc, 'Both roles put me deep in QA and defect resolution — which taught me to think about software the way testers do: what fails, what’s missed, what silently returns the wrong answer.', { x: X, y: 168, width: 560, size: 15 });
  s += `<g class="fi">${intro.svg}</g>`;

  const hy = 168 + intro.height + 26;
  s += K.label(doc, 'Dates', { x: X, y: hy, size: 9 }).svg + K.label(doc, 'Entry', { x: TX, y: hy, size: 9 }).svg;
  s += `<line x1="${X}" y1="${hy + 10}" x2="${R}" y2="${hy + 10}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;

  let y = hy + 48;
  const rows = [];
  ROLES.forEach((r, i) => {
    let g = '';
    g += K.label(doc, r.dates, { x: X, y: y - 4, size: 10.5, fill: i === 0 ? C.accent : C.ink, tracking: 0.06 }).svg;
    g += doc.text(r.place, { x: X, y: y + 16, size: 12.5, face: f.regular, fill: C.ink3 }).svg;
    g += K.serif(doc, r.role, { x: TX, y, size: 23, tracking: -0.015 }).svg;
    g += doc.text(r.org, { x: TX, y: y + 25, size: 14.5, face: f.medium, fill: C.ink2 }).svg;
    const p = K.body(doc, r.summary, { x: TX, y: y + 55, width: R - TX, size: 15 });
    g += p.svg;
    const ch = K.chips(doc, r.tags, { x: TX, y: y + 55 + p.height - 8, maxW: R - TX });
    g += ch.svg;
    // entry marker on the rule
    g += `<rect x="${LX - 4}" y="${y - 12}" width="9" height="9" fill="${i === 0 ? C.accent : C.ink}" transform="rotate(45 ${LX + 0.5} ${y - 7.5})"/>`;
    s += `<g class="up" style="animation-delay:${fx(0.15 + i * 0.15)}s">${g}</g>`;
    const bottom = y + 55 + p.height - 8 + ch.height;
    rows.push(bottom);
    if (i < ROLES.length - 1) s += `<line x1="${TX}" y1="${bottom + 26}" x2="${R}" y2="${bottom + 26}" stroke="${C.rule}" stroke-dasharray="2 4"/>`;
    y = bottom + 70;
  });
  const end = rows[rows.length - 1] + 18;
  s += `<line x1="${LX - 2}" y1="${hy + 10}" x2="${LX - 2}" y2="${end}" stroke="${C.accent}" stroke-width=".8" opacity=".75"/><line x1="${LX + 2}" y1="${hy + 10}" x2="${LX + 2}" y2="${end}" stroke="${C.accent}" stroke-width=".8" opacity=".75"/>`;
  s += `<line x1="${X}" y1="${end}" x2="${R}" y2="${end}" stroke="${K.ruleGrad(doc)}" stroke-width="1.3"/>`;
  s += K.label(doc, 'Certificates are linked under this page', { x: R, y: end + 22, size: 8.5, anchor: 'end', tracking: 0.06 }).svg;

  const H = end + 74;
  const sheet = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: '§2 · Experience', folio: '2', id: 'e' });
  return doc.render({
    width: W, height: H, body: sheet + s,
    title: 'Experience. Software Engineering Intern, DeepFold Technologies, Gurugram, May to July 2026: API contract testing, JavaScript/SQL bug fixes and QA documentation across enterprise modules. Software and IT Solutions Intern, Elegant Soft Solutions and Services, Agra, May to July 2025: data-integrity validation and reporting for a large-scale ERP (TallyPrime) migration.',
  });
}

module.exports = { 'experience.svg': experience };
