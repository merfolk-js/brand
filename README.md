# merfolk-js brand

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo/lockup-horizontal-on-dark.svg">
    <img src="logo/lockup-horizontal-on-light.svg" alt="merfolk-js" height="72">
  </picture>
</p>

Logo, favicons and brand guide for [merfolk-js](https://github.com/merfolk-js), a family of tools
for Mermaid diagrams.

**Read [BRAND.md](BRAND.md) before using anything here.** It covers which file to use where, the
colours and type, clear space, and how each project shows the brand.

## What is here

| Folder | Contents |
| --- | --- |
| [`logo/`](logo) | The mark (full, small and one-colour), horizontal and stacked lockups, and the wordmark, for light and dark grounds. All SVG, all outlined. |
| [`logo/projects/`](logo/projects) | Lockups for projects that use the org mark. |
| [`favicon/`](favicon) | `favicon.svg`, `favicon.ico`, the Apple touch icon, 192 and 512px icons and `site.webmanifest`. |
| [`avatar/`](avatar) | 1024px square avatars for GitHub and npm, dark and light. |
| [`social/`](social) | The 1200x630 share card and the 2400x800 (3:1) Ko-fi covers (merfolk-js alone, and beside mermaid-lint), dark and light. |
| [`tokens.css`](tokens.css) | The palette as CSS custom properties. |
| [`scripts/`](scripts) | The drawings and the build that writes everything above. |
| [`vendor/mermaid-lint/`](vendor/mermaid-lint) | A copy of mermaid-lint's logo, which the tests check the joint cover's copy against. Not merfolk-js's to use elsewhere. |

## Rebuilding

```bash
pnpm install
pnpm build
pnpm test
```

## Maintainer

The merfolk-js brand is created and maintained by [Jason Worden](https://github.com/jasonworden).

## Licence

The scripts are [MIT](LICENSE). The merfolk-js name and logos are not open-licensed: see
[Using the name and logos](BRAND.md#using-the-name-and-logos). Fredoka is used under the SIL Open
Font License 1.1.
