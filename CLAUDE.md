# CLAUDE.md

## Gates

CI (`.github/workflows/deploy.yml`) runs these commands. Run them in this order.

```bash
npm ci
npx --no-install next build
npm run build
```

- Run all gates before each commit and push. Do not merge while CI is red or running.
- `next build` runs ESLint, the TypeScript check and the webpack compile. `npm run build` also runs `scripts/fetch-github-stats.mjs` first. That script calls the GitHub API and can change `lib/project-stats.json`.
- `.claude/hooks/fast-gates.sh` runs the `fast` command of `.brigade/config.yaml` (`npx --no-install next build`) before `git commit` and `git push`. It blocks the call when the build fails. Change gate commands in `.brigade/config.yaml` only.
- CI runs the build only on a push to `main`. A pull request gets no build check. Run the build before you merge.

Reason: on 2026-12-05, 4 of the last 66 workflow runs failed. 2 of the 4 were `next build` compile errors. One of them (run 43299539524) broke the `main` deploy after the merge of PR #27. 0 of 34 merged PRs had a build check on the head commit.

## Numbers in documents

Each number in a doc, CHANGELOG or commit message must come from a file or a command run in the session. Put the file path or the command next to the number.

Reason: the site states numbers about other repositories. PR #13 corrected "the 525-run wording". PRs #25 and #28 matched project statements to their repos.
