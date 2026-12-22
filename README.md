# orensegal.github.io

Oren Segal's portfolio: a Next.js site, statically exported to GitHub Pages,
that links each AI agent and eval project to its public repo and writes up the
rootcause benchmark.

Live at [orensegal.github.io](https://orensegal.github.io).

```
npm ci
npm run dev
npm run build   # static export to out/
```

## Stack

Next.js 15 (App Router, static export), React, TypeScript, Tailwind CSS,
lucide-react icons.

## Structure

```
app/                    routes (home, 404, /projects, /projects/[id], /writing and its posts)
components/Calls.tsx    the six calls on the home page: pick an answer, then see what was measured
components/Figures.tsx  the evidence behind each call: a diagram, a run report, a chart or the code
lib/themes.ts           the four kinds of work (AI, evals, data, full stack) and which project sits where
components/Nav.tsx      the bar on every page, the search (Cmd+K) and the theme switch
lib/calls.json          the six questions, their choices, the measured answer and its stated limit
lib/profile.ts          experience (kept in step with public/resume.pdf), the toolkit and the stack
lib/projects.ts         project data, the single source of truth for the project list
lib/project-stats.json  star counts and last-push dates, refreshed by scripts/fetch-github-stats.mjs at prebuild
lib/rootcause-results.ts the seven benchmark settings, copied from the rootcause sweep summary
scripts/check-calls.mjs fails the build if an answer or its limit is missing from the exported page
scripts/generate-noise-map.py draws public/ny-noise.svg from the ny-noise repo's published cells
```

Project lists and detail pages are both driven by `lib/projects.ts`; add or
edit a project there rather than in a component. A new project also needs its
repo slug in `PROJECT_REPOS` in `scripts/fetch-github-stats.mjs`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys `out/` to GitHub Pages on
every push to `main`.

## License

Code is MIT (see [LICENSE](LICENSE)). The Bricolage Grotesque, Hanken Grotesk and Martian Mono fonts are
under the SIL Open Font License (see the `-OFL.txt` files in [app/fonts](app/fonts)).
