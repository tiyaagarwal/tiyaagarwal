'use strict';
/** § 7 Contact as a postcard, and a colophon to close the notebook. */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;
const W = 720;
const X = 48;
const R = W - 48;

function contact() {
  const f = K.faces();
  const doc = new Doc();
  doc.css.push(K.MOTION_CSS);
  K.hatch(doc, 'cht');
  let s = K.opener(doc, { y: 124, mark: '§7', title: 'Contact' });

  // the card
  const py = 164, ph = 300, px = X, pw = R - X;
  s += `<rect x="${px + 6}" y="${py + 6}" width="${pw}" height="${ph}" rx="14" fill="url(#cht)"/>`;
  s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="14" fill="${C.bg2}" stroke="${C.ink3}" stroke-width="1"/>`;

  // left: message
  const lx = px + 26;
  s += K.label(doc, 'Postcard', { x: lx, y: py + 34, size: 9, fill: C.accent, tracking: 0.14 }).svg;
  s += K.serif(doc, 'Let’s build', { x: lx - 1, y: py + 82, size: 30, tracking: -0.02 }).svg;
  s += K.serif(doc, 'what comes next.', { x: lx - 1, y: py + 118, size: 30, tracking: -0.02, fill: C.accent }).svg;
  const msg = doc.para('I’m always interested in hard engineering problems, ambitious products, and opportunities to learn and build. The fastest way to reach me is email.', { x: lx, y: py + 158, width: 250, size: 13.5, lineHeight: 21, face: f.regular, fill: C.ink2 });
  s += msg.svg;
  s += K.label(doc, '— Tiya', { x: lx, y: py + 158 + msg.height + 10, size: 9.5, fill: C.ink }).svg;

  // divider
  const dx = px + 304;
  s += `<line x1="${dx}" y1="${py + 24}" x2="${dx}" y2="${py + ph - 24}" stroke="${C.ink3}" stroke-width=".8"/>`;

  // postage stamp, perforated
  const sw = 78, sh = 94, sx = px + pw - 24 - sw, sy = py + 22;
  s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="${C.bg3}" stroke="${C.bg3}" stroke-width="7" stroke-dasharray="0 6.2" stroke-linecap="round"/>`;
  s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="none" stroke="${C.ink4}" stroke-width="7.6" stroke-dasharray=".01 6.2" stroke-linecap="round" opacity=".35"/>`;
  s += `<rect x="${sx + 7}" y="${sy + 7}" width="${sw - 14}" height="${sh - 14}" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width=".9"/>`;
  s += K.serif(doc, 'TA', { x: sx + sw / 2, y: sy + 58, size: 30, fill: C.accent, anchor: 'middle', tracking: -0.04 }).svg;
  s += K.label(doc, 'VIT · 2027', { x: sx + sw / 2, y: sy + sh - 15, size: 7.5, anchor: 'middle', fill: C.accent }).svg;

  // postmark with cancel waves
  const mx = sx - 18, my = sy + 56;
  let waves = '';
  for (let i = 0; i < 4; i++) {
    const y = my - 18 + i * 12;
    let d = `M${mx - 150} ${y}`;
    for (let k = 0; k < 6; k++) d += ` q 12.5 -6 25 0`;
    waves += `<path d="${d}" stroke="${C.ink}" stroke-width="1.1"/>`;
  }
  const pm = K.circleText(doc, 'VELLORE · INDIA · ', { cx: mx, cy: my, r: 25, size: 7.5, fill: C.ink, tracking: 0.2 });
  s += `<g opacity=".55" transform="rotate(-6 ${mx} ${my})">${waves}<circle cx="${mx}" cy="${my}" r="34" fill="${C.bg2}" stroke="${C.ink}" stroke-width="1.2"/><circle cx="${mx}" cy="${my}" r="18" stroke="${C.ink}" stroke-width=".8"/>${pm}${K.label(doc, '2026', { x: mx, y: my + 3, size: 8, anchor: 'middle', fill: C.ink }).svg}</g>`;

  // address lines
  const ax = dx + 26, ar = px + pw - 24;
  s += K.label(doc, 'Write to', { x: ax, y: py + 152, size: 9 }).svg;
  const lines = [
    ['tiya.agarwal04@gmail.com', C.ink],
    ['linkedin.com/in/tiyaagarwal', C.ink2],
    ['tiya-agarwal-portfolio.vercel.app', C.ink2],
  ];
  lines.forEach(([t, col], i) => {
    const y = py + 186 + i * 32;
    s += doc.text(t, { x: ax, y, size: i ? 13.5 : 15.5, face: i ? f.regular : f.medium, fill: col }).svg;
    s += `<line x1="${ax}" y1="${y + 9}" x2="${ar}" y2="${y + 9}" stroke="${C.ink4}" stroke-width=".8"/>`;
  });

  // status line under the card
  const fy = py + ph + 40;
  s += K.label(doc, 'Open to SWE & AI/ML roles · 2027', { x: X, y: fy, size: 9.5, fill: C.accent, tracking: 0.12 }).svg;
  s += K.label(doc, 'Vellore, India', { x: R, y: fy, size: 9.5, anchor: 'end', tracking: 0.12 }).svg;

  const H = fy + 52;
  const sheet = K.sheet(doc, W, H, { head: 'Tiya Agarwal — engineering notebook', section: '§7 · Contact', folio: '7', id: 'ct' });
  return doc.render({
    width: W, height: H, body: sheet + s,
    title: 'Contact. Let’s build what comes next. I’m always interested in hard engineering problems, ambitious products, and opportunities to learn and build; the fastest way to reach me is email: tiya.agarwal04@gmail.com. Also linkedin.com/in/tiyaagarwal and tiya-agarwal-portfolio.vercel.app. Open to SWE and AI/ML roles, 2027. Vellore, India.',
  });
}

function footer() {
  const f = K.faces();
  const doc = new Doc();
  const H = 172;
  let s = K.label(doc, 'Colophon', { x: X, y: 52, size: 9, fill: C.accent, tracking: 0.14 }).svg;
  s += doc.para('Set in Fraunces, Geist and JetBrains Mono. Every page here is an SVG drawn by scripts/build-assets.cjs; the activity page is redrawn each day by a GitHub Action.', { x: X, y: 80, width: 430, size: 12.5, lineHeight: 19, face: f.regular, fill: C.ink2 }).svg;
  s += K.serif(doc, 'Tiya Agarwal', { x: R, y: 82, size: 20, anchor: 'end', tracking: -0.015 }).svg;
  s += K.label(doc, 'Full-stack & AI/ML developer', { x: R, y: 102, size: 8.5, anchor: 'end' }).svg;
  const sheet = K.sheet(doc, W, H, { folio: 'fin', id: 'ft' });
  return doc.render({ width: W, height: H, body: sheet + s, title: 'Colophon: set in Fraunces, Geist and JetBrains Mono; every page is an SVG, and the activity page is redrawn daily by a GitHub Action. Tiya Agarwal, full-stack and AI/ML developer.' });
}

module.exports = { 'contact.svg': contact, 'footer.svg': footer };
void fx;
