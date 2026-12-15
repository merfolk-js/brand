// The merfolk-js mark, drawn by hand on a 64-unit grid: a trident turned over,
// so it reads as a lowercase m and as one flowchart node branching to three.
// Every function returns the inside of an <svg viewBox="0 0 64 64">.
import { LOGO } from './tokens.mjs';

const r2 = (n) => Math.round(n * 100) / 100;

// Shared measurements of the full mark.
const LEGS = [12, 32, 52]; // x of the three prongs
const ARCH_Y = 32; // where the arches spring from
const ARCH_R = 10; // arch radius, on the stroke's centre line
const STROKE = 6.5;
const FOOT_Y = 47.5; // top of the arrowheads

const head = (x, fill) =>
  `<path d="M${x - 6.5} ${FOOT_Y}H${x + 6.5}L${x} 58Z" fill="${fill}" stroke="${fill}" stroke-width="2.5" stroke-linejoin="round"/>`;
const root = (fill) =>
  `<path d="M32 5.5 38.5 12 32 18.5 25.5 12Z" fill="${fill}" stroke="${fill}" stroke-width="2.5" stroke-linejoin="round"/>`;

/** The full-colour mark, for 24px and up. One colour per prong; the root node shares the centre's. */
export function mark({ pink, teal, amber } = LOGO) {
  return [
    `<g fill="none" stroke-width="${STROKE}">`,
    `<path d="M12 48V${ARCH_Y}a${ARCH_R} ${ARCH_R} 0 0 1 20 0" stroke="${pink}"/>`,
    `<path d="M32 ${ARCH_Y}a${ARCH_R} ${ARCH_R} 0 0 1 20 0V48" stroke="${teal}"/>`,
    `<path d="M32 15V48" stroke="${amber}"/>`,
    `</g>`,
    head(LEGS[0], pink),
    head(LEGS[1], amber),
    head(LEGS[2], teal),
    root(amber),
  ].join('\n');
}

/**
 * The one-colour mark. Colour no longer separates the prongs, so each arch
 * stops `GAP` units short of the centre prong, cut parallel to it.
 */
export function markMono(fill) {
  const GAP = 2;
  const R = ARCH_R + STROKE / 2; // outer edge of an arch
  const r = ARCH_R - STROKE / 2; // inner edge
  const cut = STROKE / 2 + GAP; // from the centre line to the cut
  const dx = ARCH_R - cut; // from the arch's centre to the cut
  const yOuter = r2(ARCH_Y - Math.sqrt(R * R - dx * dx));
  const yInner = r2(ARCH_Y - Math.sqrt(r * r - dx * dx));
  const arch = (side) => {
    const x = (units) => r2(32 + side * units); // mirrored about the centre line
    const sweep = side < 0 ? [1, 0] : [0, 1];
    return `M${x(20 + STROKE / 2)} 48V${ARCH_Y}A${R} ${R} 0 0 ${sweep[0]} ${x(cut)} ${yOuter}V${yInner}A${r} ${r} 0 0 ${sweep[1]} ${x(20 - STROKE / 2)} ${ARCH_Y}V48Z`;
  };
  return [
    `<g fill="${fill}">`,
    `<path d="${arch(-1)}"/>`,
    `<path d="${arch(1)}"/>`,
    `<path d="M${32 - STROKE / 2} 15h${STROKE}v33h-${STROKE}z"/>`,
    `</g>`,
    ...LEGS.map((x) => head(x, fill)),
    root(fill),
  ].join('\n');
}

/**
 * The small cut, for sizes below 24px and for favicons. Thicker strokes, a larger root
 * node and round feet in place of arrowheads, which close up at that size.
 * The prongs are 8 units wide at x = 8, 28 and 48, so at 16px each one lands
 * on two whole pixels.
 */
export function markSmall({ pink, teal, amber } = LOGO) {
  return [
    `<g fill="none" stroke-width="8" stroke-linecap="round">`,
    `<path d="M12 58V34a10 10 0 0 1 20 0" stroke="${pink}"/>`,
    `<path d="M32 34a10 10 0 0 1 20 0V58" stroke="${teal}"/>`,
    `<path d="M32 14V58" stroke="${amber}"/>`,
    `</g>`,
    `<path d="M32 2 40 10 32 18 24 10Z" fill="${amber}" stroke="${amber}" stroke-width="2.5" stroke-linejoin="round"/>`,
  ].join('\n');
}

/** A complete 64-unit SVG document around one of the drawings above. */
export function svgDoc(inner, { title = 'merfolk-js', size = 64 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="${title}">
<title>${title}</title>
${inner}
</svg>
`;
}
