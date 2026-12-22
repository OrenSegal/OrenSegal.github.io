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
components/ColorBars.tsx  the home page and its find-the-fault game
components/Evidence.tsx the figure beside each claim, with its source
lib/claims.json         the seven claims, the false version of each, and its stated limit
lib/projects.ts         project data, the single source of truth for the project list
lib/project-stats.json  star counts and last-push dates, refreshed by scripts/fetch-github-stats.mjs at prebuild
lib/rootcause-results.ts the seven benchmark settings, copied from the rootcause sweep summary
scripts/check-claims.mjs fails the build if a false claim is in the exported page
scripts/generate-noise-map.py draws public/ny-noise.svg from the ny-noise repo's published cells
```

Project lists and detail pages are both driven by `lib/projects.ts`; add or
edit a project there rather than in a component. A new project also needs its
repo slug in `PROJECT_REPOS` in `scripts/fetch-github-stats.mjs`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys `out/` to GitHub Pages on
every push to `main`.

## License

Code is MIT (see [LICENSE](LICENSE)). The Archivo font is under the SIL Open Font
License (see [app/fonts/archivo-OFL.txt](app/fonts/archivo-OFL.txt)).
