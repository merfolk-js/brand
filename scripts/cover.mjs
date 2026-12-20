// The 1200x400 cover for a Ko-fi page (or any 3:1 banner): the mark, the org's
// name and its tagline, centred as one block so a crop at either side still
// leaves it whole. All text is outlined.
import { mark } from './mark.mjs';
import { name, run } from './text.mjs';
import { LOGO, MODES } from './tokens.mjs';

export const COVER = { width: 1200, height: 400 };
const MARK = 192; // the mark's side: its 64-unit grid at 3x
const GAP = 48; // between the mark and the text
const TITLE = 96;
const SUBTITLE = 34;

/**
 * @param {object} cover
 * @param {string} cover.title    set as a name: hyphens become edges, and the last word is quiet
 * @param {string} cover.subtitle one line under the title
 * @param {'dark' | 'light'} [cover.mode]
 */
export function cover({ title, subtitle, mode = 'dark' }) {
  const c = MODES[mode];
  const colours = { ink: c.ink, edge: LOGO.amber, last: c.muted };
  const textWidth = Math.max(
    name(title, { size: TITLE, colours }).width,
    run(subtitle, { size: SUBTITLE, weight: 400 }).width,
  );
  const left = Math.round((COVER.width - (MARK + GAP + textWidth)) / 2);
  const top = (COVER.height - MARK) / 2;
  const textX = left + MARK + GAP;
  const set = name(title, { x: textX, y: 206, size: TITLE, colours });
  const sub = run(subtitle, { x: textX, y: 262, size: SUBTITLE, weight: 400 });
  const label = escapeXml(`${title}: ${subtitle}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COVER.width} ${COVER.height}" width="${COVER.width}" height="${COVER.height}" role="img" aria-label="${label}">
<title>${label}</title>
<rect width="${COVER.width}" height="${COVER.height}" fill="${c.bg}"/>
<g transform="translate(${left} ${top}) scale(${MARK / 64})">
${mark()}
</g>
${set.svg}
<path d="${sub.d}" fill="${c.muted}"/>
</svg>
`;
}

const escapeXml = (text) =>
  text.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
