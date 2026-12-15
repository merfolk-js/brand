// Sets text in Fredoka and returns it as outlined SVG path data, so nothing
// that uses the files needs the font installed.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);
const fonts = new Map();

/** Fredoka at a static weight (400 or 600), from @fontsource/fredoka. */
export function font(weight = 600) {
  if (!fonts.has(weight)) {
    const file = require.resolve(`@fontsource/fredoka/files/fredoka-latin-${weight}-normal.woff`);
    const { buffer, byteOffset, byteLength } = readFileSync(file);
    fonts.set(weight, opentype.parse(buffer.slice(byteOffset, byteOffset + byteLength)));
  }
  return fonts.get(weight);
}

/** x-height as a fraction of the font size. */
export function xHeight(weight = 600) {
  const f = font(weight);
  return f.tables.os2.sxHeight / f.unitsPerEm;
}

/** One run of text with its baseline starting at (x, y): path data and advance width. */
export function run(text, { x = 0, y = 0, size, weight = 600 }) {
  const f = font(weight);
  // Only Fredoka's Latin subset is loaded. A character outside it would be
  // drawn as an empty box, so refuse it instead.
  const missing = [...new Set(text)].filter((ch) => f.charToGlyph(ch).index === 0);
  if (missing.length > 0) {
    throw new Error(`Fredoka's Latin subset has no glyph for: ${missing.join(' ')}`);
  }
  return {
    d: f.getPath(text, x, y, size).toPathData(2),
    width: f.getAdvanceWidth(text, size),
  };
}

/**
 * A name set the merfolk way: every hyphen is drawn as a short edge, the way a
 * flowchart joins two nodes. Returns SVG markup starting at (x, baseline y)
 * and the total width.
 *
 * `colours.ink` paints the words and `colours.edge` the hyphens. With
 * `colours.last`, the final word takes that colour instead (the quieter "js").
 */
export function name(text, { x = 0, y = 0, size, colours }) {
  const words = text.split('-');
  const edge = { width: 0.4 * size, height: 0.13 * size, margin: 0.1 * size };
  const parts = [];
  let cursor = x;
  words.forEach((word, i) => {
    if (i > 0) {
      cursor += edge.margin;
      const top = y - (xHeight() * size) / 2 - edge.height / 2;
      parts.push(
        `<rect x="${n(cursor)}" y="${n(top)}" width="${n(edge.width)}" height="${n(edge.height)}" rx="${n(edge.height / 2)}" fill="${colours.edge}"/>`,
      );
      cursor += edge.width + edge.margin;
    }
    const last = i === words.length - 1 && i > 0 && colours.last;
    const { d, width } = run(word, { x: cursor, y, size });
    parts.push(`<path d="${d}" fill="${last || colours.ink}"/>`);
    cursor += width;
  });
  return { svg: parts.join('\n'), width: cursor - x };
}

const n = (v) => Math.round(v * 100) / 100;
