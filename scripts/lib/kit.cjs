'use strict';
/**
 * Design system for the profile README: "aurora night".
 * Deep plum sheets lit by soft lilac, rose and peach glows; lavender-white
 * linework; a serif for display and mono for labels; projects drawn as plates.
 * Deliberately unlike the portfolio site (neutral black, electric blue, sans).
 */
const { Face, fx } = require('./type.cjs');

/* ---------- colour ---------- */
const C = {
  bg: '#17111F', // sheet
  bg2: '#211830', // insets, plates, cards
  bg3: '#2C2140', // tracks, raised bits
  rule: '#2F2545', // faint grid and dividers
  ink: '#F4EEFF', // lavender white: titles and linework
  ink2: '#CBBFE2', // body
  ink3: '#9A8DB6', // labels
  ink4: '#5E527C', // decoration
  accent: '#FFA98A', // peach, the main accent
  accentSoft: '#3A2333', // peach-tinted fill for highlighted boxes
  lilac: '#BBA4FF',
  rose: '#FF8ABD',
  green: '#8FE3C1', // mint: "fixed" / "ok"
};

/* ---------- type ---------- */
let F = null;
function faces() {
  if (F) return F;
  const full = new Face('x', 'Geist-Full-400.ttf');
  F = {
    // the woff2 build of Fraunces decodes '+' wrongly in fontkit, so Geist draws it
    serif: new Face('f', 'Fraunces-600.woff2', new Face('m2', 'Geist-600.ttf'), '+'),
    regular: new Face('r', 'Geist-400.ttf', full),
    medium: new Face('m', 'Geist-500.ttf', full),
    mono: new Face('j', 'JetBrainsMono-400.ttf', full),
  };
  return F;
}
/** Swap in other faces (the CI activity card uses a glyph cache instead of fontkit). */
function setFaces(obj) { F = obj; }

/* ---------- motion: slow and soft ---------- */
const MOTION_CSS = [
  '.fi{animation:fi 1.4s ease both}',
  '@keyframes fi{from{opacity:0}to{opacity:1}}',
  '.up{animation:up 1.2s cubic-bezier(.16,1,.3,1) both}',
  '@keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
  '.draw{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 2.6s cubic-bezier(.65,0,.35,1) forwards}',
  '@keyframes draw{to{stroke-dashoffset:0}}',
  '.spin{transform-box:fill-box;transform-origin:center;animation:spin 70s linear infinite}',
  '@keyframes spin{to{transform:rotate(360deg)}}',
  '.grow{transform-box:fill-box;transform-origin:left center;animation:grow 1.6s cubic-bezier(.16,1,.3,1) both}',
  '@keyframes grow{from{transform:scaleX(0)}to{transform:none}}',
  '.tw{transform-box:fill-box;transform-origin:center;animation:tw 3.6s ease-in-out infinite}',
  '@keyframes tw{0%,100%{opacity:.25;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}',
  '.drift{animation:drift 14s ease-in-out infinite alternate}',
  '@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-26px,14px)}}',
  '@media (prefers-reduced-motion:reduce){*{animation:none!important}.motion{display:none}.draw{stroke-dashoffset:0}}',
].join('');

/* ---------- icons (24x24 grid) ---------- */
const ICONS = {
  arrowRight: { d: 'M4.5 12h15M13.5 6l6 6-6 6', stroke: true },
  arrowUpRight: { d: 'M7 17L17 7M8.5 7H17v8.5', stroke: true },
  arrowDown: { d: 'M12 4.5v15M6 13.5l6 6 6-6', stroke: true },
  arrowUp: { d: 'M12 19.5v-15M6 10.5l6-6 6 6', stroke: true },
  mail: { d: 'M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7', stroke: true },
  globe: { d: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9s-1 6.4-3.6 9c-2.6-2.6-3.6-5.6-3.6-9s1-6.4 3.6-9', stroke: true },
  file: { d: 'M6.5 3h7.5l4.5 4.5V21h-12zM13.5 3v5h5M9.5 13h5M9.5 16.5h5', stroke: true },
  github: { d: 'M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-.9-.7.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.3-.3-4.7-1.2-4.7-5.1 0-1.1.4-2 1-2.7 0-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.7 5.1.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z' },
  linkedin: { d: 'M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8a.6.6 0 0 0 .6.6h16.8a.6.6 0 0 0 .6-.6V3.6a.6.6 0 0 0-.6-.6zM8.3 18.3H5.6V9.7h2.7v8.6zM6.9 8.5a1.6 1.6 0 1 1 0-3.1 1.6 1.6 0 0 1 0 3.1zm11.4 9.8h-2.7v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3H9.9V9.7h2.6v1.2h.1a2.9 2.9 0 0 1 2.6-1.4c2.8 0 3.3 1.8 3.3 4.2v4.6z' },
  leetcode: { d: 'M16.1 3.5 8.9 10.9a2 2 0 0 0 0 2.8l7.2 7.4a1.3 1.3 0 0 0 1.9-1.9l-6.6-6.9 6.6-6.9a1.3 1.3 0 0 0-1.9-1.9zM20.5 12.2h-8.2a1.3 1.3 0 0 0 0 2.6h8.2a1.3 1.3 0 0 0 0-2.6z' },
};
function icon(name, x, y, size, color, sw = 1.7) {
  const ic = ICONS[name];
  const s = size / 24;
  const style = ic.stroke
    ? `stroke="${color}" stroke-width="${fx(sw / s)}" stroke-linecap="round" stroke-linejoin="round" fill="none"`
    : `fill="${color}"`;
  return `<path transform="translate(${fx(x)} ${fx(y)}) scale(${fx(s, 4)})" d="${ic.d}" ${style}/>`;
}

/* ---------- text shortcuts ---------- */
function label(doc, str, o) {
  return doc.text(str.toUpperCase(), { face: faces().mono, size: 10.5, fill: C.ink3, tracking: 0.1, ...o });
}
function serif(doc, str, o) {
  return doc.text(str, { face: faces().serif, fill: C.ink, tracking: -0.02, ...o });
}
function body(doc, str, o) {
  return doc.para(str, { face: faces().regular, size: 15.5, fill: C.ink2, lineHeight: (o.size || 15.5) * 1.62, ...o });
}

/** the aurora gradient: lilac → rose → peach, across a box in user space */
function auroraGrad(doc, id, x1, x2) {
  doc.defs.push(`<linearGradient id="${id}" x1="${fx(x1)}" y1="0" x2="${fx(x2)}" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.lilac}"/><stop offset=".55" stop-color="${C.rose}"/><stop offset="1" stop-color="${C.accent}"/></linearGradient>`);
  return `url(#${id})`;
}
/**
 * Paint drawn text with the aurora gradient. Glyphs live in a flipped, scaled
 * group, so the gradient is applied through a mask in page coordinates.
 */
function gradientText(doc, id, svgWhite, x, y, w, h) {
  const g = auroraGrad(doc, `${id}g`, x, x + w);
  doc.defs.push(`<mask id="${id}m" maskUnits="userSpaceOnUse" x="${fx(x)}" y="${fx(y)}" width="${fx(w)}" height="${fx(h)}">${svgWhite}</mask>`);
  return `<rect x="${fx(x)}" y="${fx(y)}" width="${fx(w)}" height="${fx(h)}" fill="${g}" mask="url(#${id}m)"/>`;
}

/** the aurora gradient for horizontal rules, registered once per file */
function ruleGrad(doc, x1 = 48, x2 = 672) {
  if (!doc.ruleGrad) doc.ruleGrad = auroraGrad(doc, 'rg', x1, x2);
  return doc.ruleGrad;
}

/** four-point sparkle; twinkles unless reduced motion */
function sparkle(x, y, r, color = C.ink, delay = 0, still = false) {
  const d = `M${fx(x)} ${fx(y - r)}Q${fx(x)} ${fx(y)} ${fx(x + r)} ${fx(y)}Q${fx(x)} ${fx(y)} ${fx(x)} ${fx(y + r)}Q${fx(x)} ${fx(y)} ${fx(x - r)} ${fx(y)}Q${fx(x)} ${fx(y)} ${fx(x)} ${fx(y - r)}Z`;
  return `<path${still ? '' : ` class="tw" style="animation-delay:${delay}s"`} d="${d}" fill="${color}"/>`;
}

/* ---------- the sheet ---------- */
/**
 * A night sheet: deep plum card with an inner hairline, two soft aurora glows,
 * a faint grain and a few stars, plus a running head and a folio. A transparent
 * margin of M lets the shadow fall on the page.
 */
const M = 5;
const GLOWS = [
  [[0.92, 0.02, 0.62, C.lilac, 0.42], [0.04, 1.0, 0.5, C.rose, 0.24]],
  [[0.06, 0.0, 0.6, C.rose, 0.3], [0.98, 0.92, 0.55, C.accent, 0.22]],
  [[0.5, -0.08, 0.7, C.lilac, 0.34], [0.9, 1.05, 0.45, C.accent, 0.2]],
];
function hash(s) { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; }

function sheet(doc, W, H, { head = '', section = '', folio = '', id = 's', pad = 48, glow, stars = true } = {}) {
  const x0 = M, y0 = M - 2, w = W - 2 * M, h = H - 2 * M;
  const variant = glow == null ? hash(id) % GLOWS.length : glow;
  doc.defs.push(
    `<filter id="${id}sh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#05020A" flood-opacity=".45"/></filter>`,
    `<filter id="${id}gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="11" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 1  0 0 0 .5 -.28"/></filter>`,
    `<clipPath id="${id}cl"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="18"/></clipPath>`,
  );
  let glows = '';
  GLOWS[variant].forEach(([gx, gy, gr, col, op], i) => {
    const cx = x0 + w * gx, cy = y0 + h * gy, r = Math.max(w, 420) * gr;
    doc.defs.push(`<radialGradient id="${id}a${i}" cx="${fx(cx)}" cy="${fx(cy)}" r="${fx(r)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset=".55" stop-color="${col}" stop-opacity="${fx(op * 0.35, 3)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`);
    glows += `<rect${i === 0 ? ' class="drift"' : ''} x="${x0 - 40}" y="${y0 - 40}" width="${w + 80}" height="${h + 80}" fill="url(#${id}a${i})"/>`;
  });
  let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="18" fill="${C.bg}" filter="url(#${id}sh)"/>`;
  s += `<g clip-path="url(#${id}cl)">${glows}<rect x="${x0}" y="${y0}" width="${w}" height="${h}" filter="url(#${id}gr)" opacity=".5"/>`;
  if (stars) {
    // a few fixed, faint stars, placed from the id so every sheet differs
    let seed = hash(id) + 3;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    for (let i = 0; i < 14; i++) {
      const sx = x0 + 20 + rnd() * (w - 40), sy = y0 + 20 + rnd() * (h - 40);
      s += `<circle cx="${fx(sx)}" cy="${fx(sy)}" r="${fx(0.5 + rnd() * 0.8)}" fill="${C.ink}" opacity="${fx(0.12 + rnd() * 0.25)}"/>`;
    }
  }
  s += '</g>';
  s += `<rect x="${x0 + 0.5}" y="${y0 + 0.5}" width="${w - 1}" height="${h - 1}" rx="17.5" stroke="#FFFFFF" stroke-opacity=".09"/>`;
  s += `<rect x="${x0 + 9.5}" y="${y0 + 9.5}" width="${w - 19}" height="${h - 19}" rx="11" stroke="${C.lilac}" stroke-opacity=".1"/>`;
  if (head || section) {
    s += label(doc, head, { x: pad, y: 42, size: 9.5 }).svg;
    s += label(doc, section, { x: W - pad, y: 42, size: 9.5, anchor: 'end', fill: C.ink2 }).svg;
    s += `<line x1="${pad}" y1="52" x2="${W - pad}" y2="52" stroke="${C.ink4}" stroke-width=".8"/>`;
  }
  if (folio) {
    const t = label(doc, folio, { x: W / 2, y: H - 22, size: 9.5, anchor: 'middle', fill: C.ink3 });
    s += t.svg + sparkle(t.x - 11, H - 25.5, 3.4, C.ink4, 0, true) + sparkle(t.x + t.width + 11, H - 25.5, 3.4, C.ink4, 0, true);
  }
  return s;
}

/** "§ 2" + title, the section opener used on every sheet */
function opener(doc, { x = 48, y, mark, title, size = 46, sub }) {
  const f = faces();
  let s = doc.text(mark, { x, y: y - size * 0.62, size: 15, face: f.serif, fill: C.accent }).svg;
  const t = serif(doc, title, { x: x + 26, y, size, tracking: -0.025 });
  s += t.svg;
  if (sub) s += label(doc, sub, { x: x + 28 + t.width + 14, y: y - 4, size: 10 }).svg;
  return s;
}

/** dotted leader between two x positions on a baseline */
function leader(x1, x2, y, color = C.ink4) {
  return x2 > x1 + 6 ? `<line x1="${fx(x1)}" y1="${fx(y)}" x2="${fx(x2)}" y2="${fx(y)}" stroke="${color}" stroke-width="1.3" stroke-dasharray="0 5" stroke-linecap="round"/>` : '';
}

/** mono chip: soft pill with a hairline */
function chip(doc, str, { x, y, size = 10.5, h = 22, color = C.ink2, stroke = C.ink4, fill = C.bg2, padX = 8 } = {}) {
  const f = faces();
  const tw = doc.measure(f.mono, str, size, 0.02);
  const w = tw + padX * 2;
  const rect = `<rect x="${fx(x + 0.5)}" y="${fx(y + 0.5)}" width="${fx(w - 1)}" height="${h - 1}" rx="${(h - 1) / 2}" fill="${fill}" fill-opacity=".8" stroke="${stroke}" stroke-width=".9"/>`;
  const t = doc.text(str, { x: x + padX, y: y + h / 2 + size * 0.36, size, face: f.mono, fill: color, tracking: 0.02 });
  return { svg: rect + t.svg, w, h };
}
function chips(doc, labels, { x, y, maxW, gap = 6, rowGap = 6, ...o }) {
  let cx = x, cy = y, svg = '', h = 0;
  for (const l of labels) {
    const probe = doc.measure(faces().mono, l, o.size || 10.5, 0.02) + (o.padX || 8) * 2;
    if (cx > x && cx + probe > x + maxW) { cx = x; cy += (o.h || 22) + rowGap; }
    const c = chip(doc, l, { ...o, x: cx, y: cy });
    svg += c.svg; cx += c.w + gap; h = cy - y + c.h;
  }
  return { svg, height: h };
}

/* ---------- drawing primitives ---------- */
/** hatch pattern for offset shadows and "baseline" fills */
function hatch(doc, id = 'ht', color = C.ink3, gap = 4, op = 0.45) {
  doc.defs.push(`<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${color}" stroke-width=".9" stroke-opacity="${op}"/></pattern>`);
  return `url(#${id})`;
}
/** a rounded box with a hatched offset shadow and a mono label */
function box(doc, x, y, w, h, text, { hot = false, hatchId = 'ht', size = 10.5, sub } = {}) {
  const f = faces();
  let s = `<rect x="${fx(x + 4)}" y="${fx(y + 4)}" width="${fx(w)}" height="${fx(h)}" rx="7" fill="url(#${hatchId})"/>`;
  s += `<rect x="${fx(x)}" y="${fx(y)}" width="${fx(w)}" height="${fx(h)}" rx="7" fill="${hot ? C.accentSoft : C.bg2}" stroke="${hot ? C.accent : C.ink2}" stroke-width="1.1"/>`;
  const ty = sub ? y + h / 2 - 1 : y + h / 2 + size * 0.36;
  s += doc.text(text, { x: x + w / 2, y: ty, size, face: f.mono, fill: hot ? C.accent : C.ink, anchor: 'middle', tracking: 0.02 }).svg;
  if (sub) s += doc.text(sub, { x: x + w / 2, y: ty + 13, size: 9, face: f.mono, fill: C.ink3, anchor: 'middle' }).svg;
  return s;
}
/** straight arrow with a small open head */
function arrow(x1, y1, x2, y2, { color = C.ink2, sw = 1.1, head = 6, dash = '', cls = '' } = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx1 = x2 - head * Math.cos(a - 0.45), hy1 = y2 - head * Math.sin(a - 0.45);
  const hx2 = x2 - head * Math.cos(a + 0.45), hy2 = y2 - head * Math.sin(a + 0.45);
  return `<path${cls ? ` class="${cls}"` : ''} d="M${fx(x1)} ${fx(y1)}L${fx(x2)} ${fx(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}${cls === 'draw' ? ' pathLength="1"' : ''}/><path d="M${fx(hx1)} ${fx(hy1)}L${fx(x2)} ${fx(y2)}L${fx(hx2)} ${fx(hy2)}" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
/** numbered peach callout */
function callout(doc, n, x, y, r = 8.5) {
  return `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="${C.bg}" stroke="${C.accent}" stroke-width="1.1"/>` +
    doc.text(String(n), { x, y: y + r * 0.42, size: r * 1.25, face: faces().serif, fill: C.accent, anchor: 'middle' }).svg;
}
/** text set on a circle (for stamps and seals) */
function circleText(doc, str, { cx, cy, r, size = 10, face, fill = C.accent, tracking = 0.18, start = -90 }) {
  const fc = face || faces().mono;
  const chars = [...str];
  const widths = chars.map((c) => doc.measure(fc, c, size) + size * tracking);
  const circ = 2 * Math.PI * r;
  const total = widths.reduce((a, b) => a + b, 0);
  const scale = Math.min(1, circ / total);
  let ang = start - ((total * scale) / circ) * 180;
  let s = '';
  chars.forEach((c, i) => {
    const w = widths[i] * scale;
    const mid = ang + ((w / 2) / circ) * 360;
    if (c !== ' ') s += `<g transform="rotate(${fx(mid + 90)} ${fx(cx)} ${fx(cy)})">${doc.text(c, { x: cx, y: cy - r, size, face: fc, fill, anchor: 'middle' }).svg}</g>`;
    ang += (w / circ) * 360;
  });
  return s;
}
/** a worn seal: two rings, text on a circle, a centre mark */
function stamp(doc, { cx, cy, r = 58, text, center, color = C.accent, rotate = -8, id = 'stp', spin = true }) {
  doc.defs.push(`<filter id="${id}w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.85" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>`);
  const ring = `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${color}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r - 21}" stroke="${color}" stroke-width="1.1"/>`;
  const txt = circleText(doc, text, { cx, cy, r: r - 14.5, size: 9.5, fill: color });
  return `<g transform="rotate(${rotate} ${cx} ${cy})" filter="url(#${id}w)" opacity=".95">${ring}<g${spin ? ' class="spin"' : ''}>${txt}</g>${center || ''}</g>`;
}
/** a packet travelling along a path (SMIL, hidden with reduced motion) */
function packet(pathId, { dur = 3, begin = 0, color = C.accent, r = 2.6 } = {}) {
  return `<g class="motion"><circle r="${r}" fill="${color}" opacity="0"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite"><mpath href="#${pathId}"/></animateMotion><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></circle></g>`;
}
/** horizontal ruler with ticks, used for scales */
function ruler(x, y, w, ticks = 10, color = C.ink3) {
  let s = `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${color}" stroke-width=".9"/>`;
  for (let i = 0; i <= ticks; i++) {
    const tx = x + (w * i) / ticks;
    s += `<line x1="${fx(tx)}" y1="${y}" x2="${fx(tx)}" y2="${y - (i % 5 === 0 ? 7 : 4)}" stroke="${color}" stroke-width=".9"/>`;
  }
  return s;
}

module.exports = { C, M, faces, setFaces, MOTION_CSS, ICONS, icon, label, serif, body, auroraGrad, ruleGrad, gradientText, sparkle, sheet, opener, leader, chip, chips, hatch, box, arrow, callout, circleText, stamp, packet, ruler };
