// The 3:1 cover for a Ko-fi page (or any 3:1 banner): the mark, the org's
// name and its tagline, centred as one block so a crop at either side still
// leaves it whole. All text is outlined.
import { mark } from './mark.mjs';
import { MERMAID_LINT_ACCENT, mermaidLintMark } from './sister.mjs';
import { name, run, xHeight } from './text.mjs';
import { LOGO, MODES } from './tokens.mjs';

export const COVER = { width: 1200, height: 400 };
// Ko-fi shows the cover about 950px wide, so a 2x screen needs ~1900px. It also
// cuts every upload to 256 colours, which shows far less at twice the size.
export const COVER_PNG_WIDTH = COVER.width * 2;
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

/**
 * The cover for Jason Worden's Ko-fi page, which funds both merfolk-js and its
 * sister project mermaid-lint: each project's mark and name side by side,
 * split by a thin rule, with one shared line under them. The pair is scaled
 * to fit inside 1040px, so a crop at either side keeps both whole.
 *
 * @param {object} cover
 * @param {string} cover.subtitle one line under both names
 * @param {'dark' | 'light'} [cover.mode]
 */
export function jointCover({ subtitle, mode = 'dark' }) {
  const c = MODES[mode];
  const MAX = 1040;
  const base = { mark: 128, gap: 28, size: 64, split: 96 };
  // merfolk-js quiets its "js"; mermaid-lint sets "lint" in its site's accent.
  const sides = [
    { title: 'merfolk-js', draw: mark(), colours: { ink: c.ink, edge: LOGO.amber, last: c.muted } },
    { title: 'mermaid-lint', draw: mermaidLintMark(c.bg), colours: { ink: c.ink, edge: LOGO.amber, last: MERMAID_LINT_ACCENT[mode] } },
  ];
  const natural = (s) => base.mark + base.gap + name(s.title, { size: base.size, colours: s.colours }).width;
  const total = natural(sides[0]) + base.split + natural(sides[1]);
  const k = Math.min(1, MAX / total);
  const m = base.mark * k;
  const size = base.size * k;
  const gap = base.gap * k;
  const markTop = 112;
  const baseline = markTop + m / 2 + (xHeight() * size) / 2;
  let x = (COVER.width - total * k) / 2;
  const parts = [];
  sides.forEach((s, i) => {
    if (i > 0) {
      const mid = x + (base.split * k) / 2;
      parts.push(
        `<line x1="${r(mid)}" y1="${markTop + 8}" x2="${r(mid)}" y2="${r(markTop + m - 8)}" stroke="${c.line}" stroke-width="2"/>`,
      );
      x += base.split * k;
    }
    parts.push(`<g transform="translate(${r(x)} ${markTop}) scale(${r(m / 64)})">\n${s.draw}\n</g>`);
    const set = name(s.title, { x: x + m + gap, y: baseline, size, colours: s.colours });
    parts.push(set.svg);
    x += m + gap + set.width;
  });
  const sub = run(subtitle, { size: SUBTITLE, weight: 400 });
  const subLine = run(subtitle, { x: (COVER.width - sub.width) / 2, y: 318, size: SUBTITLE, weight: 400 });
  const label = escapeXml(`merfolk-js and mermaid-lint: ${subtitle}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COVER.width} ${COVER.height}" width="${COVER.width}" height="${COVER.height}" role="img" aria-label="${label}">
<title>${label}</title>
<rect width="${COVER.width}" height="${COVER.height}" fill="${c.bg}"/>
${parts.join('\n')}
<path d="${subLine.d}" fill="${c.muted}"/>
</svg>
`;
}

const r = (v) => Math.round(v * 100) / 100;
