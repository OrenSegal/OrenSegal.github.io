---
name: Oren Segal Portfolio
description: A TV color-bar signal used for its real job, showing when the picture is wrong. Seven flat bars, one claim each, beside the data that would give a false claim away.
colors:
  bar-grey: "#c4c4c0"
  bar-yellow: "#e8d400"
  bar-cyan: "#1cc4ca"
  bar-green: "#22b14c"
  bar-magenta: "#b81fae"
  bar-red: "#cc1420"
  bar-blue: "#1a17b8"
  black: "#000000"
  white: "#ffffff"
  fault: "#ff8c1a"
typography:
  name:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(3.25rem, 8vw, 6rem)"
    fontWeight: 800
    fontStretch: "70%"
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  claim:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.22
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  caption:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.375
spacing:
  gutter: "20px"
  gutter-lg: "40px"
  section: "64px"
  section-lg: "112px"
---

# Design System: Color Bars

## The idea

TV stations put up color bars so an engineer could see when the picture was wrong. Oren spent five years at a TV network and now builds evals, which do the same job for AI. The home page is a color-bar signal: seven bars, one claim each, with the data beside it. The visitor can make one claim false and has to find it by checking the words against the figure.

This replaces the Metro tiles of 2026-11-05. It also stands instead of the unmerged `notebook-redesign` branch, whose orange it keeps.

## Rules

1. **The page is true when it loads.** A claim turns false only after a visitor asks, one at a time, in memory. `scripts/check-claims.mjs` runs after every build and fails it if a false claim ships in the HTML.
2. **The figure never lies.** Faults change the sentence, never the data beside it. Every fault can be caught from the figure alone.
3. **Each claim states its limit** in plain text under it.
4. **Orange (`fault`) is the one color a color-bar signal never contains.** It marks the fault: the button that makes one, the status bar while one is live, the correction. Also text selection. Nothing else.
5. **A bar's color means its section.** Bars run in broadcast order, bright to dark. The eighth is black and holds contact and everything else.

## Layout

- **Strip** (`components/Strip.tsx`): eight equal links. On the home page each one also paints the tall bar above it, so scrolling leaves the labelled feet docked as the nav, and the current section's color runs into its own tab. Below 768px the labels are for screen readers only.
- **Castellations**: the thin reversed row under the bars, decorative, home page only.
- **Sections**: full-width fields with no cards, borders or shadows. Name, claim, limit and links on one side, figure on the other. The figure decides the split, so no two neighbours share a layout.
- **Inner pages**: white, black text, the strip on top. A project with a bar gets that color in its header; the others get grey.

## Type

Archivo, self-hosted, one file with a width axis. Condensed 800 for names and page titles, 600 for claims, 400 for the rest. No monospace; figures use tabular numerals.

## Contrast

Black text on grey, yellow, cyan and green. White on magenta, red, blue and black. Body text is never tinted or faded.

## Motion

Smooth scrolling to a section, off under `prefers-reduced-motion`. No entrances, no hover movement.

## Don't

- Scanlines, static, tube curvature or any other TV costume.
- A figure without a published source, or a fault the figure cannot expose.
- An eighth claim. There are seven bars; a new one replaces an old one.
