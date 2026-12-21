// mermaid-lint's mark, for artwork that shows both projects side by side. It is
// mermaid-lint's own brand, not merfolk-js's: the source of truth is
// packages/core/assets/favicon.svg in jasonworden/mermaid-lint. It draws in the
// same three logo colours, plus a darker pink for the bristles.
//
// The original cuts the gap between its two heads with a mask. The files here
// use no masks or references, so this copy paints the gap in the ground colour
// instead, which is why it needs to know the ground.
import { LOGO } from './tokens.mjs';

const BRISTLE = '#a81f55';

/**
 * The colour of "lint" in mermaid-lint's wordmark, per mode: its site's text
 * accent (docs-site/src/styles/site.css and SiteTitle.astro). "mermaid" takes
 * the ink colour and the hyphen is the amber edge, as in merfolk-js's names.
 */
export const MERMAID_LINT_ACCENT = { dark: '#8fd9bc', light: '#b3405f' };
const HEAD = 'M26 34V23C26 13 40 7 62 4C54 10 46 18 46 27V34Z';
const BRISTLES = 'M32.5 30V25C32.5 19 38 14 45 11M39.5 30V27C39.5 23 42 19 45.5 17';

const brush = (pink, transform = '') =>
  [
    `<g${transform && ` transform="${transform}"`}>`,
    `<path d="${HEAD}" fill="${pink}" stroke="${pink}" stroke-width="2" stroke-linejoin="round"/>`,
    `<path d="${BRISTLES}" fill="none" stroke="${BRISTLE}" stroke-width="3" stroke-linecap="round"/>`,
    '</g>',
  ].join('\n');

/**
 * The inside of an <svg viewBox="0 0 64 64">: a duster whose two swept heads
 * make a mermaid tail. `ground` is the colour behind it.
 */
export function mermaidLintMark(ground, { pink, teal, amber } = LOGO) {
  // The handle sits under the cup, as in the original. Both come after the
  // gap's patch, which would otherwise clip the cup's top edge.
  return [
    brush(pink, 'matrix(-1 0 0 1 64 0)'),
    `<path d="${HEAD}" fill="${ground}" stroke="${ground}" stroke-width="6.5" stroke-linejoin="round"/>`,
    brush(pink),
    `<path d="M32 51V59" stroke="${teal}" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M18 38H46V40A9 9 0 0 1 37 49H27A9 9 0 0 1 18 40Z" fill="${amber}" stroke="${amber}" stroke-width="2" stroke-linejoin="round"/>`,
  ].join('\n');
}
