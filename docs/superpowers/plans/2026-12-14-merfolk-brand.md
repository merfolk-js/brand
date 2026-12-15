# merfolk-js Brand Assets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Write the merfolk-js mark, lockups, favicons, avatars, share card, tokens and brand guide into this repo.

**Architecture:** Three sources (`scripts/mark.mjs` drawings, `scripts/tokens.mjs` colours, Fredoka from `@fontsource/fredoka`) and one build script that writes every asset. Output is committed. `node --test` checks the committed output.

**Tech Stack:** Node ESM, pnpm, opentype.js (text to outlines), @resvg/resvg-js (SVG to PNG).

**Spec:** `docs/superpowers/specs/2026-12-14-merfolk-brand-design.md`

## Global Constraints

- Hand-written SVG only: no `<text>`, `<image>`, `<mask>` or `<style>` in any output file.
- Logo colours `#e23d78`, `#0e9f8e`, `#f08c00`; pages `#ffffff` and `#14161f`.
- Text colours pass 4.5:1 on the page and surface of their mode.
- Wordmark font Fredoka 600, SIL OFL 1.1.

## Review Focus

- A project name with several hyphens: one edge per hyphen, no quiet last word.
- A share-card title or second line too long for the card: it shrinks, it does not overflow.
- A one-colour file that still holds a second colour.
- A PNG whose pixel size does not match its name or use.
- A text colour that passes on the page but fails on the surface colour.

Each has a test in `scripts/build.test.mjs`.

---

### Task 1: Colours and drawings

**Files:** `scripts/tokens.mjs`, `scripts/mark.mjs`

**Produces:** `LOGO`, `MODES`, `contrast(a, b)`, `tokensCss()`; `mark(colours?)`, `markSmall(colours?)`, `markMono(fill)`, `svgDoc(inner, opts?)`, each drawing being the inside of a 64-unit SVG.

- [x] Write the tokens and the three cuts of the mark.
- [x] Render each cut at 256, 64, 32 and 16px on white and on `#14161f`, and look at it.
- [x] Snap the small cut's prongs to whole pixels at 16px.

### Task 2: Text, lockups and the build

**Files:** `scripts/text.mjs`, `scripts/ico.mjs`, `scripts/og.mjs`, `scripts/build.mjs`

**Produces:** `name(text, { x, y, size, colours })` returning `{ svg, width }`; `ico(images)`; `ogCard({ title, subtitle, mode, org })`; `fit({ title, subtitle })` returning `{ titleSize, subtitleSize }`; `TEXT_ROOM`; `png(svg, width)`; `pnpm build`; `pnpm og <title> <subtitle> <out> [dark|light]`.

- [x] Outline text with opentype.js; draw hyphens as edges.
- [x] Write `logo/`, `favicon/`, `avatar/`, `social/` and `tokens.css`.
- [x] Look at every output at its real size, on light and dark.

### Task 3: Checks and the guide

**Files:** `scripts/build.test.mjs`, `BRAND.md`, `README.md`, `LICENSE`

- [x] Write the tests named under Review Focus, plus file, size, ICO and manifest checks.
- [x] Run `pnpm test`: all pass.
- [x] Write the brand guide and README.
