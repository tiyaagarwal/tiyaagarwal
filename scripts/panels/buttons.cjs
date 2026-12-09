'use strict';
/**
 * Link pills. They render at natural size (img height 44), so they stay crisp
 * and wrap on narrow screens. Night pills with a hairline; the primary one is
 * filled with the aurora gradient so it reads on GitHub's light and dark themes.
 */
const { Doc, fx } = require('../lib/type.cjs');
const K = require('../lib/kit.cjs');

const { C } = K;

function tag({ text, icon, iconSide = 'left', variant = 'plain', h = 44 }) {
  const doc = new Doc();
  const f = K.faces();
  const size = 11.5;
  const tw = doc.measure(f.mono, text.toUpperCase(), size, 0.1);
  const is = 15;
  const gap = 9;
  const padX = 18;
  const bh = h - 4;
  const w = Math.ceil(padX * 2 + tw + (icon ? is + gap : 0));
  const glow = variant === 'glow';
  const r = bh / 2;
  let body = '';
  if (glow) {
    const g = K.auroraGrad(doc, 'bg', 0, w);
    body += `<rect x=".5" y="2" width="${w - 1}" height="${bh}" rx="${r}" fill="${g}"/>`;
    body += `<rect x="1" y="2.5" width="${w - 2}" height="${bh / 2}" rx="${r - 0.5}" fill="#fff" opacity=".14"/>`;
  } else {
    body += `<rect x=".6" y="2.6" width="${w - 1.2}" height="${bh - 1.2}" rx="${r - 0.6}" fill="${C.bg}" stroke="${variant === 'social' ? C.ink4 : C.lilac}" stroke-opacity="${variant === 'social' ? 1 : 0.7}" stroke-width="1.2"/>`;
  }
  const fg = glow ? C.bg : C.ink;
  const iconColor = glow ? C.bg : (variant === 'social' ? C.ink2 : C.accent);
  let x = padX;
  const cy = 2 + bh / 2;
  const solid = icon === 'github' || icon === 'linkedin' || icon === 'leetcode';
  if (icon && iconSide === 'left') { body += K.icon(icon, x, cy - is / 2, is, iconColor, solid ? 0 : 1.6); x += is + gap; }
  body += doc.text(text.toUpperCase(), { x, y: cy + size * 0.36, size, face: f.mono, fill: fg, tracking: 0.1 }).svg;
  x += tw + gap;
  if (icon && iconSide === 'right') body += K.icon(icon, x, cy - is / 2, is, iconColor, 1.7);
  return doc.render({ width: w, height: h, title: text, body });
}

module.exports = {
  'btn/explore.svg': () => tag({ text: 'Read the plates', icon: 'arrowDown', iconSide: 'right', variant: 'glow' }),
  'btn/contact.svg': () => tag({ text: 'Get in touch', icon: 'arrowRight', iconSide: 'right' }),
  'btn/linkedin.svg': () => tag({ text: 'LinkedIn', icon: 'linkedin', variant: 'social' }),
  'btn/email.svg': () => tag({ text: 'Email', icon: 'mail', variant: 'social' }),
  'btn/portfolio.svg': () => tag({ text: 'Portfolio', icon: 'globe', variant: 'social' }),
  'btn/resume.svg': () => tag({ text: 'Résumé', icon: 'file', variant: 'social' }),
  'btn/github.svg': () => tag({ text: 'GitHub', icon: 'github', variant: 'social' }),
  'btn/leetcode.svg': () => tag({ text: 'LeetCode', icon: 'leetcode', variant: 'social' }),
  'btn/top.svg': () => tag({ text: 'Back to cover', icon: 'arrowUp', iconSide: 'right' }),
};
void fx;
