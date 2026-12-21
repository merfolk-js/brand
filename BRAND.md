# merfolk-js brand guide

merfolk-js is a family of tools for [Mermaid](https://mermaid.js.org) diagrams. This guide covers
its mark, wordmark, colours and type, and how each project in the family shows them.

<p>
  <img src="logo/lockup-horizontal-on-light.svg#gh-light-mode-only" alt="merfolk-js" height="72">
  <img src="logo/lockup-horizontal-on-dark.svg#gh-dark-mode-only" alt="merfolk-js" height="72">
</p>

## The mark

A trident turned over. It reads three ways: a lowercase **m**, the **trident** of the merfolk, and
a **flowchart** in which one node at the top branches to three arrows.

Each prong has one colour, and the root node shares the centre prong's. The colours are the three
that mermaid-lint and the starter templates already used in their own marks.

There are three cuts. Pick by size and by how many colours you have:

| Cut | File | Use |
| --- | --- | --- |
| Full | `logo/mark.svg` | 24px and up, on any ground listed under [Grounds](#grounds) |
| Small | `logo/mark-small.svg` | Below 24px, and favicons at any size: tab icons, list bullets |
| One colour | `logo/mark-black.svg`, `logo/mark-white.svg` | Print, engraving, stamps, and any ground the colours clash with |

The small cut has thicker prongs, a larger root node and round feet in place of arrowheads. Its
prongs are drawn to land on whole pixels at 16px. In the one-colour cut the arches stop short of
the centre prong, since colour no longer separates them.

## Lockups and wordmark

| | On light | On dark | One colour |
| --- | --- | --- | --- |
| Horizontal | `logo/lockup-horizontal-on-light.svg` | `logo/lockup-horizontal-on-dark.svg` | `…-black.svg`, `…-white.svg` |
| Stacked | `logo/lockup-stacked-on-light.svg` | `logo/lockup-stacked-on-dark.svg` | `…-black.svg`, `…-white.svg` |
| Wordmark only | `logo/wordmark-on-light.svg` | `logo/wordmark-on-dark.svg` | `…-black.svg`, `…-white.svg` |

The horizontal lockup is the default. Use the stacked one where the space is square or narrow, and
the wordmark alone only where the mark is already close by (a footer under a header that has it).

Every letter is outlined, so none of these files needs a font installed.

**Hyphens are edges.** In the wordmark, and in any project name set in the brand's type, each
hyphen is drawn as a short amber bar, the way a flowchart joins two nodes. In "merfolk-js" the
"js" is set in the muted colour: the org is named after mermaid-js, but is not only JavaScript.

## Colour

### Logo colours

For shapes only. None of the three passes 4.5:1 as text on white.

| Token | Hex | |
| --- | --- | --- |
| `--mf-pink` | `#e23d78` | Left prong |
| `--mf-teal` | `#0e9f8e` | Right prong |
| `--mf-amber` | `#f08c00` | Centre prong, root node, hyphens |

### Text and surfaces

Every text colour passes WCAG AA (4.5:1) on both the page and the surface colour of its mode. The
ratios below are on the page colour; `pnpm test` checks both.

| Token | Light | Contrast | Dark | Contrast | Use |
| --- | --- | --- | --- | --- | --- |
| `--mf-bg` | `#ffffff` | | `#14161f` | | Page |
| `--mf-surface` | `#f6f7f9` | | `#1d202c` | | Cards, code blocks |
| `--mf-line` | `#e3e5ea` | | `#2e3242` | | Borders, rules |
| `--mf-ink` | `#1f2430` | 15.5:1 | `#e8e9ee` | 14.9:1 | Body text, the wordmark |
| `--mf-muted` | `#5b6270` | 6.1:1 | `#a3a8b5` | 7.6:1 | Secondary text, the "js" |
| `--mf-pink-text` | `#c2185b` | 5.9:1 | `#f2789f` | 6.8:1 | Pink as text or links |
| `--mf-teal-text` | `#0b7a6e` | 5.2:1 | `#3fcfb8` | 9.3:1 | Teal as text or links |
| `--mf-amber-text` | `#a85800` | 5.2:1 | `#ffb347` | 10.1:1 | Amber as text |

### CSS custom properties

[`tokens.css`](tokens.css) sets all of the above: light on `:root`, dark under
`prefers-color-scheme: dark`, and either one forced with `data-theme="light"` or
`data-theme="dark"` on the root element.

```css
@import './tokens.css';

a {
  color: var(--mf-teal-text);
}
```

These are page colours. Colours inside diagrams come from astro-mermaid-kit's palettes, which
have their own contrast checks.

### Grounds

The colour mark and the `on-light` and `on-dark` lockups are made for:

- white, or a light ground no darker than `#f6f7f9`
- `#14161f`, or a dark ground no lighter than `#1d202c`

On a mid-tone, a photo or any saturated colour, use a one-colour file.

## Type

**Fredoka**, by the Fredoka Project Authors, under the SIL Open Font License 1.1.

| Weight | Use |
| --- | --- |
| 600 | The wordmark, project names, page titles |
| 400 | A supporting line beside a title, as on the share card |

Fredoka is a display face here. Body text stays in each site's own font; a system stack is fine.

To self-host it, install `@fontsource/fredoka` and import the weights you use:

```js
import '@fontsource/fredoka/400.css';
import '@fontsource/fredoka/600.css';
```

```css
h1 {
  font-family: 'Fredoka', ui-rounded, system-ui, sans-serif;
  font-weight: 600;
}
```

`@fontsource-variable/fredoka` is the same face as one variable file. Its import is
`import '@fontsource-variable/fredoka';` and its family name is `'Fredoka Variable'`, not
`'Fredoka'`.

## Clear space and minimum sizes

Keep a quarter of the mark's height clear on every side of the mark or a lockup. That is about
the width of the root node. `mark.svg` already carries a small margin inside its 64-unit box, so
measure from the drawing, not the box.

| Asset | Smallest size |
| --- | --- |
| Full mark | 24px high. Below that, switch to the small cut |
| Small cut | 16px |
| Horizontal lockup | 24px high (about 100px wide) |
| Stacked lockup | 64px high |
| Wordmark alone | 16px high |
| Print, any lockup | 8mm high |

## Favicons

Copy the contents of [`favicon/`](favicon) to the site's root and add:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

`favicon.svg` and `favicon.ico` (16, 32 and 48px) use the small cut. `apple-touch-icon.png` (180px)
and the manifest icons (192, 512 and a maskable 512) use the full mark. The manifest names its
icons from the site root; change the paths if the files live elsewhere.

`favicon.svg` has no dark-mode rule because it does not need one: the three colours show on both
light and dark browser tabs.

## Avatars and share cards

- [`avatar/avatar-dark.png`](avatar/avatar-dark.png) is the org avatar for GitHub and npm: 1024px
  square, with the mark inside the circle that either site may crop to.
  [`avatar-light.png`](avatar/avatar-light.png) is the same on white.
- [`social/og-card-dark.png`](social/og-card-dark.png) is the org's 1200x630 share card, with a
  light twin beside it.
- [`social/cover-dark.png`](social/cover-dark.png) is a 2400x800 banner for a Ko-fi cover or any
  other 3:1 header (twice Ko-fi's 1200x400, so it stays sharp on 2x screens): the mark, the name and the tagline, centred so a crop at either side keeps
  them. [`cover-light.png`](social/cover-light.png) is the same on white.
- [`social/cover-joint-dark.png`](social/cover-joint-dark.png) puts merfolk-js beside its sister
  project mermaid-lint, for the Ko-fi page that funds both, with a light twin
  ([`cover-joint-light.png`](social/cover-joint-light.png)). The mermaid-lint mark is that project's
  own brand, redrawn without its mask in [`scripts/sister.mjs`](scripts/sister.mjs) from
  `packages/core/assets/favicon.svg` in jasonworden/mermaid-lint. Use it only beside merfolk-js
  like this, and update the copy when the original changes: a
  byte-for-byte copy sits in [`vendor/mermaid-lint/`](vendor/mermaid-lint), `pnpm test` checks the
  redrawn mark against it pixel by pixel, and `pnpm check:upstream` (run weekly in CI) says when
  mermaid-lint's file has moved on. Its name follows mermaidlint.com's
  header: "lint" in the site's accent, mint on dark and rose on light.

A project makes its own card with the same layout:

```bash
pnpm og "mermaid-lightbox" "Zoom and pan for Mermaid diagrams" out/og-card
```

That writes `out/og-card.svg` and `out/og-card.png` (`out/` is git-ignored here). Add `light` as
a fourth argument for the light card. Both lines shrink to fit, so keep the second one under
about 40 characters if you want it at full size. A line too long to stay readable, or one with a
character outside Fredoka's Latin set, is refused with a message.

## How each project shows the brand

| Project | Its own mark? | What it shows |
| --- | --- | --- |
| mermaid-lightbox | No | The org mark beside its name: `logo/projects/mermaid-lightbox-on-*.svg`. The org favicon set. |
| astro-mermaid-kit | No | The org mark beside its name: `logo/projects/astro-mermaid-kit-on-*.svg`. The org favicon set. |
| astro-mermaid-starter, starlight-mermaid-starter | Yes, the flowchart "A" | They keep it. It is a placeholder that people who use the template replace, and it already uses the three logo colours. |
| mermaid-lint | Yes, the duster | It keeps its name, mark and site. It already shares the three colours and Fredoka. |

For every project:

- Set the project's name in Fredoka 600 with hyphens as edges. To add a lockup for a new project,
  put its name in `PROJECTS` in `scripts/build.mjs` and run `pnpm build`.
- Use the tokens for page colours, so a link is the same teal on every site.
- A project with its own mark says where it belongs in words, not by adding the org mark beside
  its own: a footer line such as "A merfolk-js project", linked to merfolkjs.com (until 2027-01-14, the
  temporary mirror https://merfolk.jasonworden.com, since corporate filters block new domains).
- One mark per lockup. Never the org mark and a project mark side by side.

## Do

- Use the files as they are, scaled in proportion.
- Use the small cut below 24px.
- Use a one-colour file when the ground is not on the list above.
- Leave the clear space empty.

## Don't

- Recolour the prongs, swap their colours, or apply a gradient, shadow or outline.
- Rotate the mark. Turned back over it is a plain trident, and no longer an m or a flowchart.
- Put the colour mark on a pink ground or a pink tile.
- Redraw the wordmark in another font, or type a plain hyphen in place of the edge.
- Stretch, crop or tilt anything.
- Put the mark on a busy photo without a one-colour version and enough contrast.

## Relation to Mermaid

merfolk-js is not affiliated with Mermaid or Mermaid Chart. Their mark is a pink rounded square
holding a white, tail-shaped M. To stay clearly apart from it, this brand uses no tail, no pink
tile and no capital M standing alone, and never uses its pink without the teal and amber. Do not
use Mermaid's logo to stand for a merfolk-js project; name Mermaid in words.

## Using the name and logos

The scripts in this repository are MIT licensed. The merfolk-js name and logos are not: they
identify the project. You may use them unaltered to refer or link to merfolk-js and its tools.
Please do not use them as the logo of something else, or in a way that suggests merfolk-js
endorses it.

## Rebuilding

Every asset is written by `scripts/build.mjs` from three sources: the drawings in
`scripts/mark.mjs`, the colours in `scripts/tokens.mjs`, and Fredoka from `@fontsource/fredoka`.

```bash
pnpm install
pnpm build
pnpm test
```

Edit the sources, not the output, and commit both.
