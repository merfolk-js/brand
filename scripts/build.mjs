// Makes every brand asset from the drawings in mark.mjs, the colours in
// tokens.mjs and Fredoka. `pnpm build` writes them; the output is committed.
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COVER_PNG_WIDTH, cover, jointCover } from './cover.mjs';
import { ico } from './ico.mjs';
import { mark, markMono, markSmall, svgDoc } from './mark.mjs';
import { OG, ogCard, png } from './og.mjs';
import { name } from './text.mjs';
import { LOGO, MODES, tokensCss } from './tokens.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ORG = 'merfolk-js';
export const TAGLINE = 'A family of tools for Mermaid diagrams';
/** Sub-projects with no mark of their own, which sit beside the org's. */
export const PROJECTS = ['mermaid-lightbox', 'astro-mermaid-kit'];

const n = (v) => Math.round(v * 100) / 100;
/** Every asset, by path from the repository root. The tests compare these with the committed files. */
export const FILES = new Map();
const write = (path, data) => FILES.set(path, data);

/** The four colourways every lockup comes in. */
const WAYS = {
  'on-light': { mark: mark(), ink: MODES.light.ink, edge: LOGO.amber, last: MODES.light.muted },
  'on-dark': { mark: mark(), ink: MODES.dark.ink, edge: LOGO.amber, last: MODES.dark.muted },
  black: { mark: markMono('#000000'), ink: '#000000', edge: '#000000' },
  white: { mark: markMono('#ffffff'), ink: '#ffffff', edge: '#ffffff' },
};

const doc = (width, height, title, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${n(height)}" width="${n(width)}" height="${n(height)}" role="img" aria-label="${title}">
<title>${title}</title>
${inner}
</svg>
`;

/** Mark on the left, name on the right. The name's x-height is centred on the arches and legs. */
function horizontal(text, way, { quietLast }) {
  const size = 40;
  const set = name(text, {
    x: 74,
    y: 45,
    size,
    colours: { ink: way.ink, edge: way.edge, last: quietLast ? way.last : undefined },
  });
  return doc(74 + set.width + 4, 64, text, `${way.mark}\n${set.svg}`);
}

/** Mark on top, name centred beneath. */
function stacked(text, way, { quietLast }) {
  const size = 24;
  const colours = { ink: way.ink, edge: way.edge, last: quietLast ? way.last : undefined };
  const { width } = name(text, { size, colours });
  const total = Math.max(64, width + 8);
  const set = name(text, { x: (total - width) / 2, y: 86, size, colours });
  return doc(
    total,
    96,
    text,
    `<g transform="translate(${n((total - 64) / 2)} 0)">\n${way.mark}\n</g>\n${set.svg}`,
  );
}

/** The name alone. */
function wordmark(text, way, { quietLast }) {
  const size = 40;
  const set = name(text, {
    x: 4,
    y: 36,
    size,
    colours: { ink: way.ink, edge: way.edge, last: quietLast ? way.last : undefined },
  });
  return doc(set.width + 8, 50, text, set.svg);
}

/** The mark centred on a square ground, `share` of the side wide. */
function tile(inner, { ground, share, side = 64 }) {
  const scale = share;
  const offset = (side * (1 - share)) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" width="${side}" height="${side}">
${ground ? `<rect width="${side}" height="${side}" fill="${ground}"/>` : ''}
<g transform="translate(${n(offset)} ${n(offset + 0.5 * share)}) scale(${scale})">
${inner}
</g>
</svg>
`;
}

// --- logo/ ---------------------------------------------------------------
write('logo/mark.svg', svgDoc(mark()));
write('logo/mark-small.svg', svgDoc(markSmall()));
write('logo/mark-black.svg', svgDoc(markMono('#000000')));
write('logo/mark-white.svg', svgDoc(markMono('#ffffff')));
for (const [key, way] of Object.entries(WAYS)) {
  write(`logo/lockup-horizontal-${key}.svg`, horizontal(ORG, way, { quietLast: true }));
  write(`logo/lockup-stacked-${key}.svg`, stacked(ORG, way, { quietLast: true }));
  write(`logo/wordmark-${key}.svg`, wordmark(ORG, way, { quietLast: true }));
}
for (const project of PROJECTS) {
  for (const key of ['on-light', 'on-dark']) {
    write(`logo/projects/${project}-${key}.svg`, horizontal(project, WAYS[key], { quietLast: false }));
  }
}

// --- favicon/ ------------------------------------------------------------
// The small cut at every size up to 48px; the full mark above that.
const small = svgDoc(markSmall());
write('favicon/favicon.svg', small);
write(
  'favicon/favicon.ico',
  ico([16, 32, 48].map((size) => ({ size, png: png(small, size) }))),
);
// iOS paints its own corners and needs an opaque ground.
write('favicon/apple-touch-icon.png', png(tile(mark(), { ground: '#ffffff', share: 0.72 }), 180));
write('favicon/icon-192.png', png(svgDoc(mark()), 192));
write('favicon/icon-512.png', png(svgDoc(mark()), 512));
// Maskable: the mark stays inside the central 80% circle that Android keeps.
write('favicon/icon-512-maskable.png', png(tile(mark(), { ground: '#ffffff', share: 0.6 }), 512));
write(
  'favicon/site.webmanifest',
  `${JSON.stringify(
    {
      name: ORG,
      short_name: 'merfolk',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      theme_color: MODES.dark.bg,
      background_color: MODES.light.bg,
      display: 'standalone',
    },
    null,
    2,
  )}\n`,
);

// --- avatar/ -------------------------------------------------------------
// The mark takes 62% of the side, so a circle crop clears it with room over.
for (const [key, ground] of [['dark', MODES.dark.bg], ['light', MODES.light.bg]]) {
  const svg = tile(mark(), { ground, share: 0.62 });
  write(`avatar/avatar-${key}.svg`, svg);
  write(`avatar/avatar-${key}.png`, png(svg, 1024));
}

// --- social/ -------------------------------------------------------------
for (const mode of ['dark', 'light']) {
  const svg = ogCard({ title: ORG, subtitle: TAGLINE, mode, org: true });
  write(`social/og-card-${mode}.svg`, svg);
  write(`social/og-card-${mode}.png`, png(svg, OG.width));
}

// The 3:1 banner, sized for a Ko-fi cover.
for (const mode of ['dark', 'light']) {
  const svg = cover({ title: ORG, subtitle: TAGLINE, mode });
  write(`social/cover-${mode}.svg`, svg);
  write(`social/cover-${mode}.png`, png(svg, COVER_PNG_WIDTH));
}

// The same banner shared with the sister project, for the maintainer's Ko-fi page.
for (const mode of ['dark', 'light']) {
  const svg = jointCover({ subtitle: 'Open-source tools for Mermaid diagrams', mode });
  write(`social/cover-joint-${mode}.svg`, svg);
  write(`social/cover-joint-${mode}.png`, png(svg, COVER_PNG_WIDTH));
}

// --- tokens --------------------------------------------------------------
write('tokens.css', tokensCss());

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const [path, data] of FILES) {
    const file = join(ROOT, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, data);
  }
  console.log(`wrote ${FILES.size} files`);
}
