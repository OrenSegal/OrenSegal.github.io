# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, and technical interviewers evaluating Oren Segal for AI/ML engineering roles (primary target: Applied AI Engineer, including agent evaluation and code review work). They arrive from a resume/LinkedIn link or a job application, split evenly between a fast top-level skim (positioning + proof in seconds) and a deeper technical review (clicking into project repos and code).

## Product Purpose

A personal portfolio site whose job is to get Oren Segal interviews and offers, by making his real, shipped work legible and credible fast. Success is a visitor forming an accurate, positive impression within seconds and clicking through to at least one real GitHub repo.

## Positioning

Every project shown is real, shipped, open-source, with a public repo, tests, and green CI — not speculative demos or notebook prototypes. The mechanism is specific and unglamorous-by-design: cost-safe LLM gateways, evidence-backed research agents, and CI that catches fabricated AI claims before a human sees them. This is infrastructure-for-agents work, not a chatbot-wrapper portfolio.

## Operating Context

Deployed as a static export (Next.js 14 App Router, `output: 'export'`) to GitHub Pages at `OrenSegal.github.io` — no backend, no server runtime. Content (every project) is sourced from `lib/projects.ts` as the single source of truth, driving both the list views and per-project detail pages via `generateStaticParams`. Each project's "GitHub" link points to its real public repo.

## Capabilities and Constraints

- Static site only — no server, no database, no forms that submit anywhere real (contact is `mailto:`/external profile links only).
- Must build cleanly under Next.js static export (a prior real bug: any `onClick`/event handler in a Server Component without `'use client'` silently breaks the entire static export).
- Projects are categorized as `ai-agents`, `ai-infra`, `evals`, `dev-tools`.
- `npm run lint` and `npm run build` both pass with ESLint enforced at build time (no `ignoreDuringBuilds`).

## Brand Commitments

- Name: Oren Segal.
- Target title/framing: "Applied AI Engineer", not "AI & Data Science." Open to applied AI, forward deployed and data science roles, full-time or contract, New York or remote, US permanent resident (no sponsorship needed).
- Lead proof: rootcause's model cascade on 117 held-out real CI failures (95% balanced accuracy against 97% for the strongest model alone, at about one sixth of the estimated cost, read in replay), the first call on the home page. The earlier 525-run benchmark stays written up at `/writing/rootcause-benchmark/`.
- Visual identity is the "Make the call" system documented in `DESIGN.md` (six questions, sorted into four kinds of work, that the visitor registers a call on before the result unseals in the form that kind of work produces: a diagram for AI, a run report for evals, a chart for data, the code for full stack; then a grade of the visitor's own record with its range against chance; condensed grotesque on cool grey, blue only for what was measured, yellow only for the visitor), built 2026-12-22. The serif-on-cream first version of it, the color bars, the Metro tiles, the "Utility Cutaway" spines and the gradient/glassmorphism page are retired and stay anti-references.

## Evidence on Hand

Real shipped projects, sourced from `lib/projects.ts` (each has a real public GitHub repo as `demoUrl`):
- `rootcause` — incident root-cause agent: hand-written loop, repeated cost-aware evals; committed sweep results in `results/` drive the chart on its project page and the benchmark write-up
- `sous` — Claude Code harness and doctor: guard hook, zero-test and weakened-test checks
- `signal-scout` — evidence-backed GTM research agent
- `cited` — fact-checking gate for AI citations (formerly verify-before-ship)
- `architecture-lint` — module boundary linter with ratchet baseline
- `scoped` — file locks for concurrent Claude Code sessions
- `litmus` — mutation testing for eval suites
- `rag-generation` — retrieval eval: BM25, dense and hybrid on a labelled query set
- `llm-gateway-kit` — cost and reliability layer for Swift apps, with patterns from Shelfie's gateway
- `signal-skills` — agent skills that mine podcasts and reviews into cited build proposals
- `blast-shield` — Claude Code mod (a fork of Blast Radius) that shows what a risky command will change
- `deuce` — post-merge cleanup for agent worktrees
- `ny-noise`, `nyc-congestion-pricing-dbt`, `ab-test-dbt`, `nyc-business-survival` — studies on public data, each ending in a stated answer or forecast; figures come from each repo's README

The home page is six calls from `lib/calls.json`, each a question with two to four choices, the answer, its limit and its evidence in `components/Figures.tsx`. They sit under four kinds of work from `lib/themes.ts`. AI: rootcause's cascade cost and the orchestrator's cost per solved incident, each drawn as the system that ran. Evals: litmus's 12 broken copies, as the run report. Data: Reshet's per-ad revenue and KashCash's back-test, as charts. Full stack: the spend-cap race in the first release of `llm-gateway-kit`, shown as the fix and the test that would have caught it, copied from the repo with their line numbers. The congestion-toll study left the home page to make room and keeps its figure on its project page. The visitor picks before a card opens, and their record is graded with a 95% range against chance. Under the last call the record is printed row by row, with a button that runs 1,000 random guessers on the same calls and a link that emails the record. The record lasts across pages until a reload. Shelfie's measurements are held off the site until the app is finished; its role and what was built stay. Open-source work, experience (taken from the resume), writing, the toolkit and contact follow. Project pages carry the live GitHub Actions badge, the last-push date and, where the repo publishes one, a small figure. `/writing/` indexes the posts. Shelfie is pre-launch (no outside testers yet; shelfie.food). A resume is served at `/resume.pdf`. No testimonials, press, or case-study metrics exist and none should be invented. Contact: `orenssegal@gmail.com`, `github.com/OrenSegal`, `linkedin.com/in/oren-segal`.

## Product Principles

1. Prove, don't claim — every assertion of quality should be backed by a real repo, test, or CI badge the visitor can click into.
2. Fast skim, real depth — the top of the page must land the positioning in seconds; project detail pages must reward someone who actually digs in.
3. No template tells — avoid the visual signature of AI-generated SaaS templates (violet/cyan gradients on slate-950, glassmorphism, floating blur orbs, gradient text, bounce easing, generic "Sparkles" badges).
4. Infrastructure-for-agents identity — the visual and verbal tone should read as an engineer who builds serious, unglamorous plumbing, not a hype-driven AI demo.

## Accessibility & Inclusion

No specific standard mandated by the user; hold to WCAG AA as a baseline (this was also flagged in the prior technical audit pass).
