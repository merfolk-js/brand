// The 1200x630 share card. As a module it gives ogCard(); as a command it
// writes a card for a sub-project:
//
//   pnpm og "mermaid-lightbox" "Zoom and pan for Mermaid diagrams" out/card
//
// which writes out/card.svg and out/card.png. All text is outlined.
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { mark } from './mark.mjs';
import { name, run } from './text.mjs';
import { LOGO, MODES } from './tokens.mjs';

export const OG = { width: 1200, height: 630 };
const left = 96; // the card's side margin
const TEXT_X = 392; // where both lines of text start, right of the mark
/** The width both lines of text must fit in. */
export const TEXT_ROOM = OG.width - TEXT_X - left;

/** The smallest sizes the two lines may shrink to and still be read in a link preview. */
const FLOOR = { title: 44, subtitle: 24 };

/**
 * Font sizes for the two lines: 104 and 38, or smaller where a line would run
 * off the card. Throws when a line is too long to fit at a readable size.
 */
export function fit({ title, subtitle }) {
  const shrink = (line, text, size, width) => {
    const fitted = width > TEXT_ROOM ? Math.floor((size * TEXT_ROOM) / width) : size;
    if (fitted < FLOOR[line]) {
      throw new Error(`the ${line} is too long to fit the card at ${FLOOR[line]}px or more: "${text}"`);
    }
    return fitted;
  };
  const colours = { ink: '#000000', edge: '#000000' };
  return {
    titleSize: shrink('title', title, 104, name(title, { size: 104, colours }).width),
    subtitleSize: shrink('subtitle', subtitle, 38, run(subtitle, { size: 38, weight: 400 }).width),
  };
}

/**
 * @param {object} card
 * @param {string} card.title   set as a name: hyphens become edges
 * @param {string} card.subtitle one line; past about 40 characters it gets smaller
 * @param {'dark' | 'light'} [card.mode]
 * @param {boolean} [card.org]  true for the org's own card, which quiets the "js"
 */
export function ogCard({ title, subtitle, mode = 'dark', org = false }) {
  const c = MODES[mode];
  const colours = { ink: c.ink, edge: LOGO.amber, last: org ? c.muted : undefined };
  const { titleSize, subtitleSize } = fit({ title, subtitle });
  const set = name(title, { x: TEXT_X, y: 300, size: titleSize, colours });
  const sub = run(subtitle, { x: TEXT_X, y: 372, size: subtitleSize, weight: 400 });
  const label = escapeXml(`${title}: ${subtitle}`);
  const site = run('merfolkjs.com', { x: left, y: 558, size: 30, weight: 600 });
  // The three node shapes of the family's older marks, joined by edges.
  const nodes = `<g transform="translate(${OG.width - left - 196} 522)">
<path d="M22 22H174" stroke="${c.line}" stroke-width="6" stroke-linecap="round"/>
<rect width="44" height="44" rx="11" fill="${LOGO.teal}"/>
<path d="M98 0 120 22 98 44 76 22Z" fill="${LOGO.amber}" stroke="${LOGO.amber}" stroke-width="5" stroke-linejoin="round"/>
<circle cx="174" cy="22" r="22" fill="${LOGO.pink}"/>
</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${OG.width} ${OG.height}" width="${OG.width}" height="${OG.height}" role="img" aria-label="${label}">
<title>${label}</title>
<rect width="${OG.width}" height="${OG.height}" fill="${c.bg}"/>
<g transform="translate(${left} 150) scale(4)">
${mark()}
</g>
${set.svg}
<path d="${sub.d}" fill="${c.muted}"/>
<path d="M${left} 486H${OG.width - left}" stroke="${c.line}" stroke-width="2"/>
<path d="${site.d}" fill="${c['teal-text']}"/>
${nodes}
</svg>
`;
}

const escapeXml = (text) =>
  text.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

/** Renders an SVG string to PNG at `width` pixels wide. */
export function png(svg, width) {
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [title, subtitle, out, mode = 'dark'] = process.argv.slice(2);
  if (!title || !subtitle || !out || !['dark', 'light'].includes(mode)) {
    console.error('usage: pnpm og <title> <subtitle> <output path without extension> [dark|light]');
    process.exit(1);
  }
  let svg;
  try {
    svg = ogCard({ title, subtitle, mode });
  } catch (error) {
    console.error(`og: ${error.message}`);
    process.exit(1);
  }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(`${out}.svg`, svg);
  writeFileSync(`${out}.png`, png(svg, OG.width));
  console.log(`wrote ${out}.svg and ${out}.png`);
}
