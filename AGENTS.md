# AGENTS.md

Guidance for AI agents and contributors working in this repository.

## What this is

The merfolk-js brand: the mark, lockups, wordmark, favicons, avatars, share cards and colour
tokens, all written by `scripts/build.mjs`. [BRAND.md](BRAND.md) is the guide for people who use
them. [README.md](README.md) says what is in each folder and how to rebuild.

Edit the sources (the drawings in `scripts/mark.mjs`, the colours in `scripts/tokens.mjs`), run
`pnpm build`, and commit the sources and the output together. `pnpm test` fails until the
committed text files match what the build writes and BRAND.md quotes the same colours and
contrast ratios as the tokens.

## Where the brand is copied

Other repositories hold copies of these files, not links to them, so a change here does not reach
them on its own. When you change a file in the list below, open a pull request in each repository
that copies it, in the same task. Each one's AGENTS.md or CONTRIBUTING.md names its copies.

| Repository | What it copies | Where |
| --- | --- | --- |
| `merfolk-js/merfolkjs.com` | `tokens.css`; the favicon set; `logo/lockup-horizontal-on-*.svg`; `logo/mark.svg`; the dark share card as `og-card.png` | `src/styles/tokens.css`, `public/` |
| `merfolk-js/astro-mermaid-kit` | `logo/projects/astro-mermaid-kit-on-*.svg`; the favicon set; a share card from `pnpm og`; the token colours, typed into `merfolk.css` | `docs-site/src/assets/`, `docs-site/public/`, `docs-site/src/styles/merfolk.css` |
| `merfolk-js/mermaid-lightbox` | `favicon.svg`, `favicon.ico` and `apple-touch-icon.png`; a share card from `pnpm og` | `demo/` |
| `merfolk-js/starlight-mermaid-starter` | A share card drawn with `pnpm og` and the starter's own mark; the favicon set's sizes | `public/og-card.png`, `scripts/icons.mjs` |
| `merfolk-js/.github` | Links to `logo/lockup-horizontal-on-*.svg` on `main`, not copies | `profile/README.md` |

- **A colour in `scripts/tokens.mjs`:** recopy `tokens.css` to merfolkjs.com, update the values
  in astro-mermaid-kit's `merfolk.css`, and recopy every rebuilt file that the colour appears in.
- **The mark, the wordmark or a lockup:** recopy the changed files to each repository above that
  holds them, and draw new share cards for astro-mermaid-kit, mermaid-lightbox and
  starlight-mermaid-starter.
- **Renaming or moving a file:** `merfolk-js/.github` links to the lockups by path, so a rename
  there breaks the org profile. Change its links in the same task.
- **A new project lockup:** add the project to `PROJECTS` in `scripts/build.mjs` and to the table
  in BRAND.md's "How each project shows the brand".

astro-mermaid-starter draws its own mark and copies nothing from here.

## mermaid-lint is upstream, not downstream

mermaid-lint (`jasonworden/mermaid-lint`) keeps its own mark and site. This repository copies
from it for the joint Ko-fi cover (`social/cover-joint-*`), never the other way round:

- `vendor/mermaid-lint/favicon.svg` is a byte-for-byte copy of
  `packages/core/assets/favicon.svg` there. The weekly `upstream logo` workflow
  (`pnpm check:upstream`) fails when it falls behind: copy the new file over, update
  `scripts/sister.mjs` until `pnpm test` passes, and rebuild.
- `MERMAID_LINT_ACCENT` in `scripts/sister.mjs` is the colour of "lint" from mermaid-lint's
  `docs-site/src/styles/site.css`. Nothing checks it: update it when that colour changes.

Do not copy merfolk-js files into mermaid-lint, and do not use mermaid-lint's mark anywhere but
the joint cover.

## Logos in GitHub Markdown

To show the light or dark version of a logo by theme in a README or other Markdown file on GitHub,
embed both with GitHub's theme fragments:

```html
<img src="logo/lockup-horizontal-on-light.svg#gh-light-mode-only" alt="merfolk-js" height="72">
<img src="logo/lockup-horizontal-on-dark.svg#gh-dark-mode-only" alt="merfolk-js" height="72">
```

Do not use `<picture>` with a `prefers-color-scheme` source. It follows the reader's OS, not
their GitHub theme, so a reader whose two settings differ sees the wrong version. The fragments
follow the GitHub theme, and the OS when that theme is set to sync with the system.
