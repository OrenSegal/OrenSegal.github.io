---
name: Oren Segal Portfolio
description: Six questions from Oren's work, sorted into four kinds: AI, evals, data and full stack. The visitor registers a call, the card unseals the answer in the form that kind of work produces (a diagram, a run report, a chart, the code), and the visitor's own record is graded with a range against chance. Condensed grotesque on cool grey, one blue for what was measured, one yellow for the visitor.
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
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontStretch: "80%"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
spacing:
  gutter: "20px"
  gutter-lg: "32px"
  section: "64px"
  section-lg: "96px"
---

# Design System: Make the call

## The idea

Oren's work is settling decisions with a measurement: which model, one agent or several, whether the evals can fail, a rule or a model, whether a spend cap holds under load. The home page asks the visitor the same six questions. They register a call, the card unseals what was found, the evidence behind it and where the finding stops. Then the page grades the visitor the way Oren grades a model: a rate, its 95% range, and chance as the baseline. Six calls are rarely enough to clear chance, and the page says so. A small sample that proves little is the argument for evals, and the visitor makes it with their own record.

## The four kinds of work

The work sorts into four kinds, and each one shows its evidence in the form that kind of work produces. Type, color and interaction stay one system. Only the form of the evidence changes, so the themes read as four desks in one office and not four websites.

| Kind | Sign | Its evidence is | On the home page |
|---|---|---|---|
| **AI** | three joined nodes | a diagram of the system that ran, with its cost beside it | the model cascade, one agent against an orchestrator |
| **Evals** | a ticked box | the run report, row by row, in mono | litmus's 12 broken copies |
| **Data** | three bars on a baseline | a chart with an axis | Reshet's revenue per ad, KashCash's back-test |
| **Full stack** | angle brackets | the code and the test that holds it, with the files' own line numbers and a link to those lines | the gateway's spend-cap race |

`lib/themes.ts` holds the four and maps every project to one (`ai-agents` to AI, `evals` to Evals, `data` to Data, `ai-infra` and `dev-tools` to Full stack). The calls, the first screen's index, the open-source list, the projects page, the writing rows and search all group by it. The signs are four authored 16px drawings in `components/ThemeGlyph.tsx`, one stroke weight, square caps.

## Symbols

Each one stands for something in the work. None is decoration.

1. **The mark: an estimate with its range.** A dot on a line between two end caps. It is the logo in the bar, the favicon, the line under "trust" in the first headline, and the figure that grades the visitor. Every number Oren publishes comes with one. Once the visitor has made a call, the dot in the bar's logo and in the tab's icon sits at their own rate, on every page, until they reload.
2. **The seal.** A hatched strip closes each answer until a call is registered, and the card then stamps the time: "registered 14:32:07". This is pre-registration. The rule goes on paper before the result does. While a choice is under the pointer or the keyboard, the seal reads it back: "Register “A sixth”?".
3. **The record.** Six squares, spaced by kind of work. Blue means the visitor called what was measured, yellow means they did not, hatched means they opened the answer without calling it, which counts for nothing. Under the last call the record is printed in full as a run report, the form the evals work uses: one row a call (right, missed, no call, sealed), each row a link back to its card, the tally under a rule.
4. **The four signs** above, one per kind of work.
5. **The empty range.** The mark with no dot: n = 0, nothing measured (`components/EmptyRange.tsx`). It is drawn on the 404 page with the address that was asked for, in search when nothing matches, and in the record when every answer was opened without a call.

## Rules

1. **The answer is always on the page.** The exported HTML holds every answer and its limit, so a reader without JavaScript and a crawler get all six. Only a script seals them. `scripts/check-calls.mjs` runs after every build and fails it if one is missing.
2. **The outcome leads and the limit follows.** Headline, one or two sentences, then the limit in grey with its label. A limit is never dropped.
3. **Every choice is plausible.** No joke options. The measured choice sits in a different position from card to card.
4. **Blue (`accent`) means measured.** The measured choice, the bar or band the call is about, the dot in the mark, the highlighted lines in a code excerpt, links on hover and focus. Nothing decorative is blue.
5. **Yellow (`mark`) means the visitor.** Their call when it missed, and text selection. Nothing else.
6. **Evidence is the published thing.** A chart plots published numbers, and where only a ratio is public it says what it is set against. A run report repeats the repo's own rows. Code is copied line for line from a named commit, keeps the file's line numbers and links to those lines. Every value is also printed as text.
7. **The visitor's grade is computed, not written.** The range is a Wilson interval on their calls. Chance is the mean of one over the number of choices on the calls they made. The sentence under it follows from the two. The baseline can also be run: a button sends 1,000 random guessers through the calls the visitor made, draws how many got each score, and counts those who did as well or better. Each press is a new sample, and the page says so.
8. **Shelfie's measurements are held back** until the app is finished. The role and what was built stay; figures do not. `check-calls.mjs` fails the build if a Shelfie call returns before its `HELD` list is emptied.
9. **Mono is for code and measurement.** Code, file paths, a run report, a timestamp, a tick on a scale. Words that are only labels are set in the sans.

## Layout

- **Bar** (`components/Nav.tsx`): the mark and name, five section links, search, theme switch, resume. Sticky on every page. The link for the section being read is underlined in blue. Search opens with Cmd+K, Ctrl+K or `/`.
- **First screen**: the positioning sentence on the left with the name in the paragraph under it. On the right, the four kinds of work as an index: sign, name, one line, and how many calls and projects sit under it. Each row jumps to that kind's calls.
- **Calls**: grouped under a heavy rule and a heading per kind of work. The visitor's record stays in view in the left margin on a wide screen, and as a bar pinned to the bottom on a small one. The bar jumps to the full record under the last call: the run report on the left, the baseline run on the right, and a link that emails the record. A small screen reads the verdict sentence there. Each call is a raised panel. The full-stack call runs its code at full width under the text; the other three put the evidence beside it.
- **Sections**: a hairline above, the title in the left margin where it stays in view, the content in the main column. No section numbers and no small label above a heading. Lists are ruled rows, not cards. Only the six calls sit on raised panels, because they are the only things to press.
- **Toolkit**: each entry is the path it opens in its repo, in mono, because it is a file.
- **Inner pages**: the same bar, column and type. A project's breadcrumb carries its kind and sign. A project with a figure shows it in a raised panel beside its header.

## Type

Bricolage Grotesque, narrowed on its width axis, for headlines, questions and large figures. Hanken Grotesk for anything read at length and for labels. Martian Mono, narrowed, under rule 9. All three are self-hosted. Numbers that change use tabular numerals. Nothing is set in capitals.

## Color

Cool grey ground, white panels, near-black ink. Light is the default and follows the system setting; the switch in the bar overrides it and is remembered. Dark is its own set of steps in `app/globals.css`, not an inversion. Body text is `ink` or `ink2`, never the accent. The caret and scrollbar take their colors from the same tokens.

## Motion

Every motion answers a press or marks a state change. Nothing loops and nothing moves on scroll.

- **Curves.** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for anything that enters or opens. Ease-in-out for something already on screen that moves to a new place. Nothing eases in, nothing bounces.
- **A press.** Buttons and choices scale to 0.97 while held, over 160ms.
- **A call opening**, the one authored moment: the seal folds and the panel grows (0.4s), the headline, answer, figure, limit and links rise 8px out of a 4px blur at 0, 50, 70, 90 and 120ms (0.3s each), then the bars are revealed from the left with a clip (0.5s, 60ms apart). Closing takes 0.2s. It plays for a call opened on this visit to the page; a record carried back from a project page is drawn already open.
- **The record.** A square fades in from 90%. The dot and band move to the new rate and range with transforms, 0.3s, and so does the dot in the bar's logo.
- **The stamp.** The registered time comes down on the card from 135%, 0.22s.
- **A baseline run.** Its bars are revealed from the left when the button is pressed, 0.5s, 40ms apart, and again on every press.
- **The first headline.** The range under "trust" is revealed once, then its dot lands.
- **Search does not animate.** It opens from the keyboard, often.
- **Theme.** The new theme wipes out in a circle from the switch, where the browser supports view transitions.
- **Hover** styles apply only where a pointer can hover.
- **Reduced motion** keeps a short fade where something appeared and drops every movement, wipe and press. The answers still open.

## Don't

- A seventh call. A new one replaces an old one, and each kind of work keeps at least one.
- An answer without its limit, or evidence without a published source.
- A Shelfie figure, until the hold in rule 8 is lifted.
- A different palette, typeface or card style per kind of work. The form of the evidence is the theme.
- Mono for words that are not code or measurement, capitals for labels, a small label above a heading, numbered sections, a row of big numbers with captions, a grid or dot pattern as a background.
- Serif headlines on cream paper, gradients, glass, glows, or a second accent color.
- Motion that loops, follows the scroll, or plays without a press or a state change behind it.
- The retired systems: the serif-and-cream first version, color bars, Metro tiles, the Utility Cutaway spines.
