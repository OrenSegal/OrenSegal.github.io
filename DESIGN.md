---
name: Oren Segal Portfolio
description: Six decisions from Oren's work, asked as questions. The visitor makes the call, then the card opens on what was measured. Editorial type on warm paper, one blue for the measured answer, one yellow for the visitor's guess.
colors:
  paper: "#f7f5ef"
  raised: "#fffefa"
  ink: "#16150f"
  ink2: "#5c5950"
  rule: "#dbd6c9"
  accent: "#1f3ad6"
  mark: "#f7d55c"
  neutral: "#aaa597"
  paper-dark: "#10100f"
  raised-dark: "#191917"
  ink-dark: "#eeece5"
  ink2-dark: "#a6a398"
  rule-dark: "#32312d"
  accent-dark: "#93a5ff"
  mark-dark: "#e0b028"
  neutral-dark: "#68655c"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.5rem, 5.4vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  question:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.28
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.08em"
spacing:
  gutter: "20px"
  gutter-lg: "32px"
  section: "64px"
  section-lg: "96px"
---

# Design System: Make the call

## The idea

Oren's work is settling decisions with a measurement: which model, whether the evals can fail, a rule or a model, whether the toll worked. The home page asks the visitor the same six questions. They pick an answer, then the card opens on what was measured, the figure behind it and where the measurement stops. A wrong guess is the argument for evals, and the visitor makes it themselves.

This replaces the color bars of 2026-12-21, which opened on decoration, asked the visitor to proofread, and led each claim with its caveat. The outcome is now the reveal.

## Rules

1. **The answer is always on the page.** The exported HTML holds every answer and its limit, so a reader without JavaScript and a crawler get all six. Only a script hides them. `scripts/check-calls.mjs` runs after every build and fails it if one is missing.
2. **The outcome leads and the limit follows.** Headline, one or two sentences, then the limit in grey with its label. A limit is never dropped.
3. **Every choice is plausible.** No joke options. The measured choice sits in a different position from card to card.
4. **Blue (`accent`) means measured.** The measured choice, the bar or band the call is about, links on hover and focus. Nothing decorative is blue.
5. **Yellow (`mark`) means the visitor.** Their guess, and text selection. Nothing else.
6. **A figure plots what is published.** Where only a ratio is public, the figure says what it is set against. Every value is also printed as text.

## Layout

- **Bar** (`components/Nav.tsx`): name, five section links, search, theme switch, resume. Sticky on every page. Search opens with Cmd+K, Ctrl+K or `/`.
- **First screen**: the positioning sentence on the left, four checkable facts on the right. None of the four is an answer to a call.
- **Sections**: a hairline above, a numbered mono label in a left margin column that stays in view, the content in the main column. Lists are ruled rows, not cards. Only the six calls sit on raised panels, because they are the only things to press.
- **Inner pages**: the same bar, column and type. A project with a figure shows it in a raised panel beside its header.

## Type

Newsreader for headlines, questions and large figures. Geist for anything read at length. Geist Mono, uppercase and tracked, for labels: section numbers, dates, units. All three are self-hosted. Numbers in figures use tabular numerals.

## Color

Light is the default and follows the system setting; the switch in the bar overrides it and is remembered. Dark is its own set of steps in `app/globals.css`, not an inversion. Body text is `ink` or `ink2`, never the accent.

## Motion

An answer fades up 8px in 0.35s when its card opens. Smooth scrolling to a section. Both are off under `prefers-reduced-motion`. No entrances on load, no hover movement.

## Don't

- A seventh call. A new one replaces an old one.
- An answer without its limit, or a figure without a published source.
- Gradients, glass, glows, or a second accent color.
- The retired systems: color bars, Metro tiles, the Utility Cutaway spines.
