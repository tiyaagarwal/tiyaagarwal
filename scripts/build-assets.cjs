#!/usr/bin/env node
'use strict';
/**
 * Builds every SVG in ../assets from the panel modules.
 *   node scripts/build-assets.cjs            # all
 *   node scripts/build-assets.cjs hero about # files whose name contains a word
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'assets');
const PANELS = ['hero', 'buttons', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
const only = process.argv.slice(2);

let n = 0;
for (const name of PANELS) {
  const file = path.join(__dirname, 'panels', `${name}.cjs`);
  if (!fs.existsSync(file)) continue;
  const mod = require(file);
  for (const [out, fn] of Object.entries(mod)) {
    if (only.length && !only.some((w) => out.includes(w))) continue;
    const svg = fn();
    const dest = path.join(OUT, out);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, svg);
    n++;
    console.log(`${out.padEnd(34)} ${(Buffer.byteLength(svg) / 1024).toFixed(1).padStart(6)} KB`);
  }
}
console.log(`${n} file(s) written to assets/`);

/* Glyph cache for scripts/activity.cjs, which runs in CI without fontkit or
   font files. Outlines come from Fraunces, Geist and JetBrains Mono (SIL OFL 1.1). */
if (!only.length || only.includes('glyphs')) {
  const K = require('./lib/kit.cjs');
  const { roundPath } = require('./lib/type.cjs');
  const f = K.faces();
  const chars = [];
  for (let c = 32; c < 127; c++) chars.push(String.fromCharCode(c));
  chars.push('—', '·', '’', '–', '§');
  const dump = (face) => {
    const glyphs = {};
    for (const ch of chars) {
      if (!face.has(ch)) continue;
      const g = face.font.glyphForCodePoint(ch.codePointAt(0));
      glyphs[ch] = { d: roundPath(g.path.toSVG()), adv: g.advanceWidth };
    }
    return { upm: face.upm, glyphs };
  };
  const cache = { serif: dump(f.serif), regular: dump(f.regular), mono: dump(f.mono) };
  fs.writeFileSync(path.join(__dirname, 'glyphs.json'), JSON.stringify(cache));
  console.log(`glyphs.json ${(fs.statSync(path.join(__dirname, 'glyphs.json')).size / 1024).toFixed(1)} KB`);
}
