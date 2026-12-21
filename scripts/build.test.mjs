// Checks the committed assets: that they exist, are the sizes they claim,
// need no font, and that the text colours pass WCAG AA.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { FILES } from './build.mjs';
import { mark, markMono, markSmall } from './mark.mjs';
import { TEXT_ROOM, fit, ogCard, png } from './og.mjs';
import { mermaidLintMark } from './sister.mjs';
import { name, run } from './text.mjs';
import { LOGO, MODES, contrast, tokensCss } from './tokens.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(ROOT, path));
const svgs = ['logo', 'logo/projects', 'favicon', 'avatar', 'social'].flatMap((dir) =>
  readdirSync(join(ROOT, dir))
    .filter((file) => file.endsWith('.svg'))
    .map((file) => `${dir}/${file}`),
);

/** Width and height from a PNG's IHDR chunk. */
function pngSize(buffer) {
  assert.equal(buffer.subarray(1, 4).toString(), 'PNG');
  return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
}

test('every colourway of every lockup is there', () => {
  for (const way of ['on-light', 'on-dark', 'black', 'white']) {
    for (const kind of ['lockup-horizontal', 'lockup-stacked', 'wordmark']) {
      assert.ok(existsSync(join(ROOT, `logo/${kind}-${way}.svg`)), `${kind}-${way}`);
    }
  }
  for (const file of ['mark', 'mark-small', 'mark-black', 'mark-white']) {
    assert.ok(existsSync(join(ROOT, `logo/${file}.svg`)), file);
  }
});

test('no SVG needs a font, an embedded image or a mask', () => {
  assert.ok(svgs.length >= 20);
  for (const path of svgs) {
    const svg = read(path).toString();
    assert.doesNotMatch(svg, /<text|font-family|<image|<mask|<style|href=/, path);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/, path);
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 [\d.]+ [\d.]+"/, path);
  }
});

test('one-colour files use one colour', () => {
  for (const [way, hex] of [['black', '#000000'], ['white', '#ffffff']]) {
    for (const kind of ['mark', 'lockup-horizontal', 'lockup-stacked', 'wordmark']) {
      const colours = new Set(read(`logo/${kind}-${way}.svg`).toString().match(/#[0-9a-f]{6}/g));
      assert.deepEqual([...colours], [hex], `${kind}-${way}`);
    }
  }
});

test('the colour mark uses the three logo colours and nothing else', () => {
  for (const drawing of [mark(), markSmall()]) {
    assert.deepEqual(new Set(drawing.match(/#[0-9a-f]{6}/g)), new Set(Object.values(LOGO)));
  }
  assert.deepEqual(new Set(markMono('#123456').match(/#[0-9a-f]{6}/g)), new Set(['#123456']));
});

test('PNG files are the sizes their names and uses call for', () => {
  const sizes = {
    'favicon/apple-touch-icon.png': [180, 180],
    'favicon/icon-192.png': [192, 192],
    'favicon/icon-512.png': [512, 512],
    'favicon/icon-512-maskable.png': [512, 512],
    'avatar/avatar-dark.png': [1024, 1024],
    'avatar/avatar-light.png': [1024, 1024],
    'social/og-card-dark.png': [1200, 630],
    'social/og-card-light.png': [1200, 630],
    'social/cover-dark.png': [2400, 800],
    'social/cover-light.png': [2400, 800],
    'social/cover-joint-dark.png': [2400, 800],
    'social/cover-joint-light.png': [2400, 800],
  };
  for (const [path, size] of Object.entries(sizes)) assert.deepEqual(pngSize(read(path)), size, path);
});

test('favicon.ico holds 16, 32 and 48px images', () => {
  const file = read('favicon/favicon.ico');
  assert.equal(file.readUInt16LE(2), 1);
  assert.equal(file.readUInt16LE(4), 3);
  [16, 32, 48].forEach((size, i) => {
    const entry = 6 + 16 * i;
    assert.equal(file.readUInt8(entry), size);
    const offset = file.readUInt32LE(entry + 12);
    const length = file.readUInt32LE(entry + 8);
    assert.deepEqual(pngSize(file.subarray(offset, offset + length)), [size, size]);
  });
});

test('the manifest parses and its icons exist', () => {
  const manifest = JSON.parse(read('favicon/site.webmanifest'));
  assert.equal(manifest.name, 'merfolk-js');
  assert.equal(manifest.icons.length, 3);
  for (const icon of manifest.icons) {
    const [width, height] = pngSize(read(`favicon${icon.src}`));
    assert.equal(icon.sizes, `${width}x${height}`);
  }
});

test('text colours pass WCAG AA on both grounds of their mode', () => {
  for (const [mode, c] of Object.entries(MODES)) {
    for (const role of ['ink', 'muted', 'pink-text', 'teal-text', 'amber-text']) {
      for (const ground of ['bg', 'surface']) {
        const ratio = contrast(c[role], c[ground]);
        assert.ok(ratio >= 4.5, `${mode} ${role} on ${ground} is ${ratio.toFixed(2)}:1`);
      }
    }
  }
});

test('tokens.css is what the tokens module writes', () => {
  assert.equal(read('tokens.css').toString(), tokensCss());
  assert.match(tokensCss(), /--mf-pink: #e23d78;/);
});

test('a name draws one edge per hyphen and quiets only a last word it is given a colour for', () => {
  const colours = { ink: '#111111', edge: '#222222', last: '#333333' };
  const kit = name('astro-mermaid-kit', { size: 40, colours: { ink: '#111111', edge: '#222222' } });
  assert.equal(kit.svg.match(/<rect/g).length, 2);
  assert.doesNotMatch(kit.svg, /#333333/);
  const org = name('merfolk-js', { size: 40, colours });
  assert.equal(org.svg.match(/<rect/g).length, 1);
  assert.equal(org.svg.match(/#333333/g).length, 1);
  const plain = name('merfolk', { size: 40, colours });
  assert.doesNotMatch(plain.svg, /<rect|#333333/);
  assert.ok(org.width > plain.width);
});

test('long share-card lines shrink to stay inside the card', () => {
  const card = {
    title: 'starlight-mermaid-starter',
    subtitle: 'A Starlight docs template with Mermaid diagrams built in',
  };
  const { titleSize, subtitleSize } = fit(card);
  assert.ok(titleSize < 104 && subtitleSize < 38);
  const colours = { ink: '#000000', edge: '#000000' };
  assert.ok(name(card.title, { size: titleSize, colours }).width <= TEXT_ROOM);
  assert.ok(run(card.subtitle, { size: subtitleSize, weight: 400 }).width <= TEXT_ROOM);
  assert.doesNotMatch(ogCard(card), /NaN|undefined/);
});

test('short share-card lines keep their full size', () => {
  assert.deepEqual(fit({ title: 'merfolk-js', subtitle: 'Tools' }), { titleSize: 104, subtitleSize: 38 });
});

test('share-card text with markup characters still makes a well-formed, renderable card', () => {
  const svg = ogCard({ title: 'kit', subtitle: 'Diagrams & "themes" <fast>' });
  assert.match(svg, /aria-label="kit: Diagrams &amp; &quot;themes&quot; &lt;fast&gt;"/);
  assert.equal(png(svg, 1200).subarray(1, 4).toString(), 'PNG');
});

test('the committed text assets are exactly what the build makes', () => {
  // PNG and ICO bytes can differ between platforms, so those are checked by size above.
  const text = [...FILES].filter(([path]) => /\.(svg|css|webmanifest)$/.test(path));
  assert.ok(text.length >= 25);
  for (const [path, data] of text) {
    assert.equal(read(path).toString(), data, `${path} is stale: run pnpm build`);
  }
  for (const path of FILES.keys()) assert.ok(existsSync(join(ROOT, path)), path);
});

test('BRAND.md quotes the same colours and contrast ratios as the tokens', () => {
  const guide = read('BRAND.md').toString();
  for (const [name, hex] of Object.entries(LOGO)) {
    assert.ok(guide.includes(`| \`--mf-${name}\` | \`${hex}\` |`), name);
  }
  for (const name of Object.keys(MODES.light)) {
    const cell = (mode) => {
      const hex = MODES[mode][name];
      const ratio = /ink|muted|-text/.test(name) ? `${contrast(hex, MODES[mode].bg).toFixed(1)}:1` : '';
      return `\`${hex}\` | ${ratio}`.trim();
    };
    assert.ok(guide.includes(`| \`--mf-${name}\` | ${cell('light')} | ${cell('dark')} |`), name);
  }
});

test('BRAND.md and README.md only point at files that exist', () => {
  for (const doc of ['BRAND.md', 'README.md']) {
    const paths = read(doc).toString().match(/\b(?:logo|favicon|avatar|social)\/[\w./-]+\.(?:svg|png|ico|webmanifest)/g);
    assert.ok(paths.length > 0, doc);
    for (const path of paths) assert.ok(existsSync(join(ROOT, path)), `${doc}: ${path}`);
  }
});

test('text the font cannot draw is refused, not drawn as boxes', () => {
  assert.throws(() => run('łódź', { size: 40 }), /no glyph for: ł ź/);
  assert.throws(() => ogCard({ title: 'kit', subtitle: 'схема' }), /no glyph/);
});

test('a share-card line too long to stay readable is refused', () => {
  assert.throws(() => fit({ title: 'kit', subtitle: 'word '.repeat(60) }), /subtitle is too long/);
  assert.throws(() => fit({ title: 'a-very-long-project-name-'.repeat(4), subtitle: 'x' }), /title is too long/);
});

test("the mermaid-lint mark matches mermaid-lint's own favicon.svg", () => {
  // vendor/mermaid-lint/favicon.svg is a byte-for-byte copy of the original;
  // `pnpm check:upstream` says when it falls behind. Both are drawn on the same
  // ground at 256px and compared pixel by pixel.
  const ground = '#11141c';
  const box = (inner) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${ground}"/>${inner}</svg>`;
  const original = read('vendor/mermaid-lint/favicon.svg')
    .toString()
    .replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
  const render = (svg) => new Resvg(svg, { fitTo: { mode: 'width', value: 256 } }).render().pixels;
  const [want, got] = [render(box(original)), render(box(mermaidLintMark(ground)))];
  let off = 0;
  for (let i = 0; i < want.length; i++) if (Math.abs(want[i] - got[i]) > 8) off++;
  // Edge anti-aliasing differs by a handful of values; a moved or missing
  // shape changes thousands.
  assert.ok(off < 200, `${off} of ${want.length} channel values differ`);
});
