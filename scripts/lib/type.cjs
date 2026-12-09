'use strict';
/**
 * Text engine for the README artwork.
 *
 * GitHub serves README images with a strict CSP, so an SVG cannot load web
 * fonts. Instead every string is shaped with fontkit (kerning included) and
 * drawn as outlines. Each glyph is defined once per file and placed with
 * <use>, which keeps the files small.
 *
 * Two backends share one interface:
 *   - fontkit faces (local build, full shaping and kerning)
 *   - a glyph cache JSON (CI, no dependencies, used for the activity card)
 */
const fs = require('fs');
const path = require('path');

const FONT_DIR = process.env.README_FONTS_DIR || path.join(__dirname, '..', '.fonts');

function loadFontkit() {
  const tries = [process.env.FONTKIT_PATH, 'fontkit'].filter(Boolean);
  for (const t of tries) {
    try {
      const m = require(t);
      if (typeof m.create === 'function') return m.create;
      if (m.default && typeof m.default === 'function') return m.default;
      if (m.default && typeof m.default.create === 'function') return m.default.create;
    } catch (_) { /* try next */ }
  }
  throw new Error('fontkit not found: `npm i fontkit` or set FONTKIT_PATH');
}

/* ---------- fontkit-backed faces ---------- */
class Face {
  constructor(id, file, fallback, skip = '') {
    const create = loadFontkit();
    this.id = id;
    this.font = create(fs.readFileSync(path.join(FONT_DIR, file)));
    this.upm = this.font.unitsPerEm;
    this.fallback = fallback || null;
    this.skip = skip; // characters this face draws badly; the fallback draws them
  }
  has(ch) { return !this.skip.includes(ch) && this.font.hasGlyphForCodePoint(ch.codePointAt(0)); }
  /** Returns [{face, gid, path, x (font units)}], advance (font units). */
  shape(text, trackingUnits = 0) {
    const out = [];
    let cursor = 0;
    // split into runs by coverage so missing glyphs (arrows) use the fallback face
    const runs = [];
    for (const ch of text) {
      const f = this.has(ch) || !this.fallback ? this : this.fallback;
      const last = runs[runs.length - 1];
      if (last && last.face === f) last.str += ch; else runs.push({ face: f, str: ch });
    }
    for (const run of runs) {
      const r = run.face.font.layout(run.str);
      const k = this.upm / run.face.upm; // fallback faces may use other units per em
      r.glyphs.forEach((g, i) => {
        const p = r.positions[i];
        out.push({ face: run.face, gid: g.id, glyph: g, x: cursor + p.xOffset * k, y: p.yOffset * k, k });
        cursor += p.xAdvance * k + trackingUnits;
      });
    }
    return { glyphs: out, advance: cursor - (out.length ? trackingUnits : 0) };
  }
  glyphPath(g) { return g.glyph.path.toSVG(); }
}

/* ---------- glyph-cache faces (CI) ---------- */
class CachedFace {
  constructor(id, data) {
    this.id = id;
    this.upm = data.upm;
    this.map = data.glyphs; // char -> {d, adv}
  }
  has(ch) { return !!this.map[ch]; }
  shape(text, trackingUnits = 0) {
    const out = [];
    let cursor = 0;
    for (const ch of text) {
      const g = this.map[ch] || this.map['?'];
      out.push({ face: this, gid: ch.codePointAt(0), d: g.d, x: cursor, y: 0 });
      cursor += g.adv + trackingUnits;
    }
    return { glyphs: out, advance: cursor - (out.length ? trackingUnits : 0) };
  }
  glyphPath(g) { return g.d; }
}

function roundPath(d) {
  return d.replace(/-?\d*\.\d+/g, (n) => String(Math.round(parseFloat(n))))
    .replace(/([MLQCZ])\s+/g, '$1').replace(/\s+/g, ' ');
}

/**
 * A Doc collects glyph definitions, defs and CSS for one SVG file.
 */
class Doc {
  constructor() {
    this.glyphs = new Map();
    this.defs = [];
    this.css = [];
  }
  ref(face, g) {
    const key = `${face.id}${g.gid}`;
    if (!this.glyphs.has(key)) this.glyphs.set(key, roundPath(face.glyphPath(g)));
    return key;
  }
  /** measure text width in px */
  measure(face, text, size, tracking = 0) {
    const s = size / face.upm;
    return face.shape(text, tracking * face.upm).advance * s;
  }
  /**
   * Draw one line of text. Returns { svg, width }.
   * opts: x, y (baseline), size, face, fill, tracking (em), anchor, cls, style, opacity
   */
  text(str, o) {
    const face = o.face;
    const s = o.size / face.upm;
    const shaped = face.shape(str, (o.tracking || 0) * face.upm);
    const width = shaped.advance * s;
    let x = o.x;
    if (o.anchor === 'end') x -= width;
    else if (o.anchor === 'middle') x -= width / 2;
    const uses = shaped.glyphs
      .filter((g) => (g.glyph ? g.glyph.path.commands.length : g.d))
      .map((g) => (g.k && g.k !== 1
        ? `<use href="#${this.ref(g.face, g)}" transform="translate(${Math.round(g.x)} ${Math.round(g.y || 0)}) scale(${fx(g.k, 4)})"/>`
        : `<use href="#${this.ref(g.face, g)}" x="${Math.round(g.x)}"${g.y ? ` y="${Math.round(g.y)}"` : ''}/>`))
      .join('');
    const attrs = [
      `transform="translate(${fx(x)} ${fx(o.y)}) scale(${fx(s, 5)} ${fx(-s, 5)})"`,
      o.fill ? `fill="${o.fill}"` : '',
      o.opacity != null ? `opacity="${o.opacity}"` : '',
    ].filter(Boolean).join(' ');
    let svg = `<g ${attrs}>${uses}</g>`;
    if (o.cls || o.style) svg = `<g${o.cls ? ` class="${o.cls}"` : ''}${o.style ? ` style="${o.style}"` : ''}>${svg}</g>`;
    return { svg, width, x };
  }
  /** Greedy word wrap. Returns array of line strings. */
  wrap(str, face, size, maxWidth, tracking = 0) {
    const words = str.split(/\s+/);
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (line && this.measure(face, test, size, tracking) > maxWidth) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }
  /** Paragraph: wraps and draws. Returns { svg, height, lines } */
  para(str, o) {
    const lines = o.lines || this.wrap(str, o.face, o.size, o.width, o.tracking);
    const lh = o.lineHeight || o.size * 1.5;
    const parts = lines.map((ln, i) => this.text(ln, { ...o, y: o.y + i * lh }).svg);
    return { svg: parts.join(''), height: lines.length * lh, lines };
  }
  render({ width, height, title, body }) {
    const glyphDefs = [...this.glyphs].map(([k, d]) => `<path id="${k}" d="${d}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" role="img" aria-label="${esc(title)}">` +
      `<title>${esc(title)}</title>` +
      `<style>${this.css.join('')}</style>` +
      `<defs>${glyphDefs}${this.defs.join('')}</defs>` +
      body + '</svg>\n';
  }
}

function fx(n, p = 2) { return +n.toFixed(p); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

module.exports = { Face, CachedFace, Doc, FONT_DIR, fx, esc, roundPath };
