---
name: Oren Segal Portfolio
description: Six questions from Oren's work. The visitor registers a call, the card unseals what was measured, and the visitor's own record is graded with a range against chance. Condensed grotesque on cool grey, one blue for what was measured, one yellow for the visitor.
colors:
  paper: "#f3f4f6"
  raised: "#ffffff"
  ink: "#0c0d10"
  ink2: "#545964"
  rule: "#d1d4da"
  accent: "#1c3cf0"
  mark: "#ffd640"
  neutral: "#a0a5b0"
  paper-dark: "#0b0c0e"
  raised-dark: "#131519"
  ink-dark: "#eceef2"
  ink2-dark: "#9aa0ab"
  rule-dark: "#2c2f36"
  accent-dark: "#8ea2ff"
  mark-dark: "#f2c230"
  neutral-dark: "#606570"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontStretch: "84%"
    fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)"
    fontWeight: 650
    lineHeight: 0.94
    letterSpacing: "-0.025em"
  question:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontStretch: "92%"
    fontSize: "clamp(1.375rem, 2.1vw, 1.6875rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontStretch: "80%"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.06em"
spacing:
  gutter: "20px"
  gutter-lg: "32px"
  section: "64px"
  section-lg: "96px"
---

# Design System: Make the call

## The idea

Oren's work is settling decisions with a measurement: which model, whether the evals can fail, one agent or several, a rule or a model, whether the toll worked. The home page asks the visitor the same six questions. They register a call, the card unseals what was measured, the figure behind it and where the measurement stops. Then the page grades the visitor the way Oren grades a model: a rate, its 95% range, and chance as the baseline. Six calls are rarely enough to clear chance, and the page says so. A small sample that proves little is the argument for evals, and the visitor makes it with their own record.

The first version of this system (2026-12-22, morning) set it in a serif on warm cream paper. That look reads as a default, so it is retired along with the color bars it replaced.

## Symbols

Each one stands for something in the work. None is decoration.

1. **The mark: an estimate with its range.** A dot on a line between two end caps. It is the logo in the bar, the favicon, the line under "trust" in the first headline, and the figure that grades the visitor. Every number Oren publishes comes with one.
2. **The seal.** A hatched strip closes each answer until a call is registered, and the card then stamps the time: "Registered 14:32:07". This is pre-registration. The rule goes on paper before the result does.
3. **The record.** Six squares. Blue means the visitor called what was measured, yellow means they did not, hatched means they opened the answer without calling it, which counts for nothing.
4. **Graph paper.** A dot grid behind the first screen only, fading out by the first section.
5. **The empty range.** The 404 page draws the mark with no dot: n = 0, nothing measured.

## Rules

1. **The answer is always on the page.** The exported HTML holds every answer and its limit, so a reader without JavaScript and a crawler get all six. Only a script seals them. `scripts/check-calls.mjs` runs after every build and fails it if one is missing.
2. **The outcome leads and the limit follows.** Headline, one or two sentences, then the limit in grey with its label. A limit is never dropped.
3. **Every choice is plausible.** No joke options. The measured choice sits in a different position from card to card.
4. **Blue (`accent`) means measured.** The measured choice, the bar or band the call is about, the dot in the mark, links on hover and focus. Nothing decorative is blue.
5. **Yellow (`mark`) means the visitor.** Their call when it missed, and text selection. Nothing else.
6. **A figure plots what is published.** Where only a ratio is public, the figure says what it is set against. Every value is also printed as text.
7. **The visitor's grade is computed, not written.** The range is a Wilson interval on their calls. Chance is the mean of one over the number of choices on the calls they made. The sentence under it follows from the two.
8. **Shelfie's measurements are held back** until the app is finished. The role and what was built stay; figures do not. `check-calls.mjs` fails the build if a Shelfie call returns before its `HELD` list is emptied.

## Layout

- **Bar** (`components/Nav.tsx`): the mark and name, five section links, search, theme switch, resume. Sticky on every page. The link for the section being read is underlined in blue. Search opens with Cmd+K, Ctrl+K or `/`.
- **First screen**: the positioning sentence on the left, four checkable facts on the right. None of the four is an answer to a call.
- **Calls**: the visitor's record stays in view in the left margin on a wide screen, and as a bar pinned to the bottom on a small one. Each call is a raised panel with a heavy top rule, like a form.
- **Sections**: a hairline above, a numbered mono label in the left margin, the content in the main column. Lists are ruled rows, not cards. Only the six calls sit on raised panels, because they are the only things to press.
- **Inner pages**: the same bar, column and type. A project with a figure shows it in a raised panel beside its header.

## Type

Bricolage Grotesque, narrowed on its width axis, for headlines, questions and large figures. Hanken Grotesk for anything read at length. Martian Mono, narrowed, uppercase and tracked, for labels: section numbers, dates, units, stamps. All three are self-hosted. Numbers that change use tabular numerals.

## Color

Cool grey ground, white panels, near-black ink. Light is the default and follows the system setting; the switch in the bar overrides it and is remembered. Dark is its own set of steps in `app/globals.css`, not an inversion. Body text is `ink` or `ink2`, never the accent.

## Motion

Every motion answers a press or marks a state change. Nothing loops and nothing moves on scroll.

- **One curve.** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for everything that enters or opens. Nothing eases in, nothing bounces.
- **A press.** Buttons and choices scale to 0.97 while held.
- **A call opening**, in order: the seal folds and the panel grows (0.45s), the label, headline, answer, limit and links rise 10px out of a 4px blur, 70ms apart, then the bars draw from the left, 90ms apart.
- **The record.** A square pops in from 60%. The dot and band slide to the new rate and range.
- **The first headline.** The range under "trust" draws once, then its dot lands.
- **Search.** The dialog drops 6px from 98% in 0.18s, from the top, where it was called from.
- **Theme.** The new theme wipes out in a circle from the switch, where the browser supports view transitions.
- **Hover** styles apply only where a pointer can hover.
- All of it is off under `prefers-reduced-motion`, and the answers still open.

## Don't

- A seventh call. A new one replaces an old one.
- An answer without its limit, or a figure without a published source.
- A Shelfie figure, until the hold in rule 8 is lifted.
- Serif headlines on cream paper, gradients, glass, glows, or a second accent color.
- Motion that loops, follows the scroll, or plays without a press or a state change behind it.
- The retired systems: the serif-and-cream first version, color bars, Metro tiles, the Utility Cutaway spines.
