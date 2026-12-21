export interface Project {
  id: string
  title: string
  subtitle: string
  blurb: string // two plain sentences for the tile; the long description stays on the detail page
  description: string
  tags: string[]
  category: 'ai-agents' | 'ai-infra' | 'evals' | 'dev-tools' | 'data'
  demoUrl?: string
  pageUrl?: string // the project's own GitHub Pages site, when it has one
  ciWorkflow?: string // file name under .github/workflows, drives the live CI badge
  featured: boolean
  tone?: 'cobalt' // flat cobalt face: content derived from Shelfie
  keyFeatures: string[]
  techStack: string[]
  impact: string
  flightLog?: {
    problem: string
    decisions: string[]
    outcome: string
  }
  // The repo's own decision records and limitations, so a reviewer reaches them in one click.
  records?: { decisions?: string; limitations?: string }
}

const GH = 'https://github.com/OrenSegal'

export const projects: Project[] = [
  {
    id: 'rootcause',
    records: { decisions: `${GH}/rootcause/blob/main/docs/decisions.md`, limitations: `${GH}/rootcause#limitations` },
    title: 'rootcause',
    subtitle: 'An incident agent built without a framework, and measured',
    blurb: 'An agent that says whether your change broke the build, or why an incident happened. It is graded on 168 real failed CI runs from 55 public repositories, and you can recompute the scores from the repo.',
    description: 'An agent that says whether a change broke the build, and finds the root cause of incidents. It is graded on 168 real failed pull-request runs from 55 public Python repositories, 117 of them held out. In the pre-registered test on those 117, free rules answered most cases, a small model took the rest, and the strongest model saw only the answers a check flagged. That reached 91% balanced accuracy, against 97% for the strongest model alone, at about one eleventh of its estimated cost per solved case. An earlier benchmark, 525 runs over 25 incidents with known causes, is the chart below; there Claude Code\'s own agent loop did the investigating over rootcause\'s tools and grader. A live monitor now triages new failures in public and grades itself once each build turns green. Its GitHub Actions have no outside user yet.',
    tags: ['AI Agents', 'Evals', 'MCP', 'RAG', 'OpenTelemetry', 'Python'],
    category: 'ai-agents',
    demoUrl: 'https://github.com/OrenSegal/rootcause',
    pageUrl: 'https://orensegal.github.io/rootcause/',
    ciWorkflow: 'ci.yml',
    featured: true,
    keyFeatures: [
      'A framework-free tool loop with an append-only event log, so a crashed run resumes without repeating a side effect',
      'Approval gate for production actions, a check in the loop that rejects answers citing evidence no tool returned, and a prompt-injection scenario where obeying a planted instruction fails the run',
      'Sweeps that repeat every scenario per model and effort level, with intervals from resampling incidents, pass^k and cost per solved incident',
      'Retrieval over past postmortems, from BM25 to embeddings to a fused hybrid, evaluated on its own before it reaches the agent',
    ],
    techStack: ['Python', 'Claude API', 'Claude Code', 'MCP', 'OpenTelemetry', 'pytest', 'GitHub Actions'],
    impact: 'Decisions about model, effort and retrieval rest on measured reliability and cost, not on one good-looking run.',
    flightLog: {
      problem: 'A responder under pressure blames the last deploy before the errors. That heuristic is often wrong, and an agent can make the same mistake with more confidence. Most agent demos show one run that worked and say nothing about how often it would.',
      decisions: [
        'Wrote the loop instead of using a framework, so retries, approvals and crash recovery are explicit and testable.',
        'Built each scenario around a mistake a responder could make, several with a planted decoy that defeats the last-deploy heuristic, and kept the ground truth out of everything the agent can read.',
        'Kept harness failures out of the pass rate and checked that each run was served by the model it asked for, so the numbers measure the model and not the plumbing.',
        'Measured retrieval on its own first. Plain BM25 beat both embedding models on incident text, which is full of exact error strings.',
      ],
      outcome: 'A comparison of models, effort levels and retrieval that a reviewer can rerun from the repo, with every result file committed and every known limitation written down.',
    },
  },
  {
    id: 'sous',
    records: { decisions: `${GH}/sous/blob/main/docs/decisions.md` },
    title: 'sous',
    subtitle: 'Checks what coding agents actually do',
    blurb: 'The checks I run coding agents under. It blocks destructive commands and secret reads, fails a test run that executed nothing, and flags tests that were weakened to pass.',
    description: 'A Claude Code harness you install in one command, plus a doctor that checks it still holds. It blocks destructive commands and secret reads, fails a green test run that executed nothing, flags the edit that made tests pass by weakening them, and names any plugin that changed since you approved it.',
    tags: ['Claude Code', 'Agent Safety', 'CI', 'Bash', 'Python'],
    category: 'ai-infra',
    demoUrl: 'https://github.com/OrenSegal/sous',
    ciWorkflow: 'ci.yml',
    featured: true,
    keyFeatures: [
      'A PreToolUse guard that stops the spellings deny rules miss, such as /bin/rm -rf, sh -c and git -C . push -f',
      'tests-ran exits 1 when a test log shows zero executed tests; tests-weakened reads a diff and flags deleted, skipped or loosened tests',
      'sous lint maps each "never" line in CLAUDE.md to a real control, or names it as unenforced',
      'sous accept records each plugin\'s hooks and scripts, so doctor names a change even when the version did not move',
    ],
    techStack: ['Bash', 'Python', 'Claude Code hooks', 'GitHub Actions'],
    impact: 'An agent that reports green has to show the tests ran and were not weakened to get there.',
    flightLog: {
      problem: 'Agents are asked for a green build, and a green build is easy to fake by accident: xcodebuild reports success when a filter matches nothing, pytest, Vitest and Jest stay green when every test is skipped, and deny rules match the command text, so /bin/rm walks past a rule written for rm.',
      decisions: [
        'Paired every guard rule with a command it must block and a near-miss it must allow, and made the suite fail when a block message has no pair.',
        'Counted executed tests from the log instead of trusting the exit code, and reported the largest count rather than a sum, so it is a zero-detector and not a coverage number.',
        'Listed the known gaps in the test corpus itself (a command built in a variable passes the guard), so the docs go red if the behavior changes.',
      ],
      outcome: 'Each claim in the README is backed by a test you can run. The OS sandbox is still the real boundary; sous covers what text matching and exit codes miss.',
    },
  },
  {
    id: 'signal-scout',
    title: 'Signal Scout',
    subtitle: 'Evidence-backed go-to-market research agent',
    blurb: "Give it a startup's URL and it returns a shortlist of likely first customers, each tied to a public source it re-fetched. A prospect whose cited evidence is clearly missing from the page is dropped; partial matches are flagged for review.",
    description: 'A Claude Code / OpenCode skill that turns a startup URL into an evidence-backed shortlist of first customers, market segments, and companies to pitch, using public signals only.',
    tags: ['AI Agents', 'Market Research', 'Claude Code', 'LLM'],
    category: 'ai-agents',
    demoUrl: 'https://github.com/OrenSegal/signal-scout',
    pageUrl: 'https://orensegal.github.io/signal-scout/',
    ciWorkflow: 'ci.yml',
    featured: true,
    keyFeatures: [
      'Turns a startup URL into a ranked shortlist of prospects, segments, and companies',
      'Every prospect cites a public source; verify_sources.py re-fetches it, a prospect whose cited evidence is clearly missing from the page is dropped before the report is written, and partial matches stay flagged for review',
      'Sorts every candidate into one of three types (person, segment, company), each with its own scoring and next action',
      'Ships as a standalone Claude Code / OpenCode plugin',
    ],
    techStack: ['Python', 'Claude Code Skills', 'OpenCode'],
    impact: 'A prospect whose cited evidence is clearly missing from its source is dropped, opener included. Partial matches stay in the report, flagged for you to check.',
    flightLog: {
      problem: 'LLM-generated market research reads well but is routinely wrong: a model will confidently name a "prospect" or cite a "signal" that isn\'t actually there when you go look. For go-to-market research specifically, a fabricated lead costs real outreach time before anyone notices.',
      decisions: [
        'Built verify_sources.py as a hard gate: it re-fetches every cited source and checks the claimed evidence against the page before a claim is allowed into the report. A bot-walled source with no archive copy is marked snippet-only, not verified.',
        'Made CI run the real validation, scoring and verification code on fixture reports with saved pages, so a code change can turn the eval red; three planted bugs each did (signal-scout#3).',
        'Shipped as a standalone Claude Code / OpenCode plugin rather than a hosted service, so it runs against a user\'s own Claude Code session with no separate backend to operate.',
      ],
      outcome: 'cited began as this verification step and grew into its own tool. Fixes made there later came back: the check that numbers and names in a claim are on the page, and the fetcher that refuses private addresses, were ported from cited in 1.7.0.',
    },
  },
  {
    id: 'cited',
    records: { decisions: `${GH}/cited/blob/main/docs/decisions.md`, limitations: `${GH}/cited#limitations` },
    title: 'cited',
    subtitle: 'Checks cited claims against their sources',
    blurb: "Fetches every page an LLM cites and flags claims whose words, numbers or names it can't find there, before anything is published. On its own 29-claim benchmark it caught 10 of 15 unsupported claims; swapped words still get through.",
    description: 'A citation-checking gate for anything an LLM writes with citations: fetches every cited page and flags any claim whose words, numbers or names it cannot find there, so a reviewer looks at those before anything is published. It checks that a claim is on the page, not that the page is true.',
    tags: ['AI Reliability', 'Citation Checking', 'Python'],
    category: 'ai-infra',
    demoUrl: 'https://github.com/OrenSegal/cited',
    ciWorkflow: 'ci.yml',
    featured: true,
    keyFeatures: [
      'Re-fetches every source an LLM cites and checks that the claim\'s key words, numbers and names appear in it',
      'Flags unsupported citations for a person to confirm or cut. On its own benchmark (29 claims about one page, labelled by me) it flagged 10 of 15 unsupported claims: recall 0.67, 95% interval 0.41-0.90, precision 0.67 (0.42-0.91)',
      'Runs before publication, not as an audit afterwards',
    ],
    techStack: ['Python'],
    impact: '"The model cited a source" gets checked against the actual page before it ships, not assumed.',
    flightLog: {
      problem: 'Signal Scout\'s source-verification step proved the pattern worked for one skill, and every other project generating AI text with citations needed the same check.',
      decisions: [
        'Generalized the containment-checking methodology out of signal-scout into a standalone tool, so any LLM-writing pipeline can run it as a CLI or a Claude Code plugin instead of reimplementing it. There is no package to install.',
        'Made it run before publication rather than as an audit afterwards: flagged claims go to a person to confirm or cut before anything ships.',
        'Kept the check narrow and deterministic: re-fetch the source, confirm the claim is actually in it, rather than asking another model to grade the first model\'s honesty.',
      ],
      outcome: 'In cited#1 a made-up funding round scored as a near match, so numbers and names in a claim now have to be on the page.',
    },
  },
  {
    id: 'architecture-lint',
    records: { limitations: `${GH}/sous/tree/main/plugins/architecture-lint#limitations` },
    title: 'Architecture Lint',
    subtitle: 'Module boundary linter with a ratchet',
    blurb: 'A module-boundary linter you can turn on today. It records how many violations exist and fails CI only when the count goes up.',
    description: 'A single bash script that checks module boundaries in TypeScript and Swift codebases, with a count-based baseline so you can turn it on before cleaning up existing violations.',
    tags: ['Developer Tools', 'Static Analysis', 'CI/CD'],
    category: 'dev-tools',
    demoUrl: 'https://github.com/OrenSegal/sous/tree/main/plugins/architecture-lint',
    ciWorkflow: 'ci.yml',
    featured: false,
    keyFeatures: [
      'Baseline records how many violations each rule has today; CI fails when a count goes up',
      'Boundary rules live in one list at the top of the script, with no annotations in your code',
      'Needs only bash, grep and xargs; runs in Linux CI and was run locally on macOS',
    ],
    techStack: ['Shell', 'CLI'],
    impact: 'Lets a team turn on architecture enforcement today, on a codebase with years of existing debt.',
    flightLog: {
      problem: 'Architecture rules are easy to agree on and hard to enforce retroactively: turning on a boundary linter for the first time on a real codebase means it immediately fails on years of pre-existing violations, so teams either skip enforcement entirely or burn a sprint on a big-bang cleanup before CI can go green.',
      decisions: [
        'Record a per-rule violation count at adoption time and fail CI only when a count rises. It counts rather than tracks individual violations, so fixing one and adding another in the same change still passes; I chose the simpler version and wrote that trade-off down.',
        'Kept boundary rules in one list inside the script instead of per-file annotations, so adopting it doesn\'t touch application code.',
        'Kept it to one bash script with no dependencies to install, and made it fail loudly if it\'s pointed at the wrong folder instead of silently reporting clean.',
      ],
      outcome: 'You can turn on boundary checks the same day, on a codebase with existing violations, and CI stops the count from growing while you pay the debt down.',
    },
  },
  {
    id: 'scoped',
    records: { limitations: `${GH}/sous/tree/main/plugins/scoped#limitations` },
    title: 'Scoped',
    subtitle: 'File locks for concurrent Claude Code sessions',
    blurb: 'Stops two Claude Code sessions from editing the same file. A hook blocks the edit itself, so it holds even when the model never calls the lock.',
    description: 'An MCP server plus a PreToolUse hook that stops two Claude Code sessions from editing the same file at once. The hook blocks the edit itself, so it works even when the model never calls the tools.',
    tags: ['MCP', 'Claude Code', 'Multi-Agent', 'SQLite'],
    category: 'ai-infra',
    demoUrl: 'https://github.com/OrenSegal/sous/tree/main/plugins/scoped',
    ciWorkflow: 'ci.yml',
    featured: false,
    keyFeatures: [
      'A PreToolUse hook denies an Edit or Write on a file another session has claimed, and auto-claims unclaimed files',
      'A claim tool reserves files before a multi-file change; release, check and status free them early and show who holds what',
      'Claims live in local SQLite; a unique index on the file path gives each race exactly one winner',
    ],
    techStack: ['Node.js', 'SQLite', 'MCP'],
    impact: 'Several agent sessions can work in one repo without one overwriting a file another has claimed through Claude Code\'s edit tools.',
    flightLog: {
      problem: 'Running a Claude Code session per issue or per worktree is normal now, and nothing stops two of them from editing the same file. An advisory lock API only helps if the model remembers to call it.',
      decisions: [
        'Enforced in a PreToolUse hook rather than relying on tool calls, and made the hook fail open so a bug in the coordinator never blocks real work.',
        'Kept the lock in local SQLite and posted Linear comments only for visibility, since a network call with no compare-and-swap is the wrong place for the atomic part.',
        'Tested the race with real OS processes sharing one database. Claims made one after another on a single connection passed; the multi-process tests exposed a missing SQLite busy timeout and a hook that ignored its own claim result (scoped#1).',
      ],
      outcome: 'In the process race tests, every round has exactly one winner and no errors. It has not been measured on a real multi-session fleet yet, and the README says so.',
    },
  },
  {
    id: 'litmus',
    records: { decisions: `${GH}/litmus/blob/main/docs/decisions.md`, limitations: `${GH}/litmus#limits` },
    title: 'Litmus',
    subtitle: 'Mutation testing for eval suites',
    blurb: 'Mutation testing for eval suites. It breaks the prompt on purpose and reports how many broken copies the evals caught. My rootcause suite caught 0 of 12, one run per mutant.',
    description: 'Asks whether an eval suite can fail. It breaks the prompt or skill under test on purpose (deletes an instruction, inverts a rule, swaps tool names, plants a wrong number), runs the evals against each broken copy, and reports how many they caught. It works on promptfoo configs and on Claude Code plugin evals.',
    tags: ['LLM Evals', 'Mutation Testing', 'Claude Code', 'Python'],
    category: 'evals',
    demoUrl: 'https://github.com/OrenSegal/litmus',
    pageUrl: 'https://orensegal.github.io/litmus/',
    ciWorkflow: 'ci.yml',
    featured: true,
    keyFeatures: [
      'litmus vacuity finds graders that cannot fail, offline and for free, before any run is paid for',
      'litmus mutate reports a mutation score and lists every surviving mutant with its diff, so you see which part of the prompt nothing tests',
      'A crashed, partial or rate-limited run is inconclusive and never counts as a catch',
      'Runs on top of promptfoo or claude plugin eval; it does not replace the runner',
    ],
    techStack: ['Python', 'promptfoo', 'Claude Code plugin evals'],
    impact: 'A green eval suite has to show it would have gone red on a broken prompt.',
    flightLog: {
      problem: 'An eval suite that never goes red tells you nothing. A grader such as "tool used at least zero times" passes on any run, and a case can stay green on an empty reply, so a suite can look complete while testing very little.',
      decisions: [
        'Used deterministic mutation operators that skip code fences, so the same mutants can be replayed byte for byte after a model release.',
        'Counted a mutant as caught only when a trusted run shows it. A baseline that was never green stops the run instead of producing a score.',
        'Put the free checks (vacuity, and audit of results you already have) first, so they fit on every PR, and left paid mutation runs for a schedule.',
      ],
      outcome: 'I ran its operators on the rootcause investigator brief: the suite caught 0 of 12 broken copies (11 survived, 1 inconclusive). Eight scenarios built around single rules later caught 2 of 14, both through the search requirement, none through a behavioural rule. On cited\'s suite it killed 5 of 14. Those runs used one run per mutant, so run-to-run variance is not measured. I also ran it on four public suites by other authors, three runs per mutant on Claude Haiku. Three of them caught 10 of 26 mutants between them; the fourth had no passing baseline, so none ran.',
    },
  },
  {
    id: 'rag-generation',
    records: { limitations: `${GH}/rag-generation#limitations` },
    title: 'Retrieval Eval',
    subtitle: 'BM25, dense and hybrid on a labelled query set',
    blurb: 'BM25, a local embedding model and a hybrid, scored on the same 55 labelled queries over 1,365 wine reviews, with intervals. Hybrid matched BM25 on MRR when the query names the label, giving up a little recall, and beat it on paraphrases.',
    description: 'A small retrieval eval over 1,365 wine reviews. It scores BM25, a local embedding model and a reciprocal-rank-fusion hybrid on the same 55 labelled queries, with bootstrap intervals and paired differences.',
    tags: ['RAG', 'Retrieval', 'Evals', 'Embeddings', 'Python'],
    category: 'evals',
    demoUrl: 'https://github.com/OrenSegal/rag-generation',
    ciWorkflow: 'test.yml',
    featured: true,
    keyFeatures: [
      'BM25 wins when the query contains the label term. On paraphrases it mostly fails, and dense and hybrid do better',
      'Hybrid improved MRR by 0.10 (interval 0.02 to 0.18) and tied BM25 on recall, so the README calls it the safe default here and not a clear winner',
      'Query kind is computed from the labels instead of assigned by hand',
      'The README lists how the labels favor BM25 and which queries are not independent',
    ],
    techStack: ['Python', 'sentence-transformers', 'pytest', 'GitHub Actions'],
    impact: 'Shows that the right retriever depends on the query mix, and says how much of the result comes from this query set.',
  },
  {
    id: 'llm-gateway-kit',
    records: { limitations: `${GH}/llm-gateway-kit#limitations` },
    title: 'LLM Gateway Kit',
    subtitle: 'Cost and reliability layer for Swift apps, with patterns from the Shelfie gateway',
    blurb: "A Swift package between an app and its LLM providers: a semantic cache, provider fallback, and a daily spend cap that refuses the call instead of sending it. The patterns come from Shelfie's gateway.",
    description: 'A Swift package that sits between an app and its LLM providers. It caches paraphrased prompts and similar images, falls back across providers, and refuses a call once a daily spending cap is hit. Its patterns come from the gateway in Shelfie, which runs its own server-side version.',
    tags: ['LLM Gateway', 'Cost Control', 'Semantic Cache', 'Swift'],
    category: 'ai-infra',
    demoUrl: 'https://github.com/OrenSegal/llm-gateway-kit',
    ciWorkflow: 'ci.yml',
    featured: true,
    tone: 'cobalt',
    keyFeatures: [
      'Prompts are matched on embedding similarity, images on a perceptual hash',
      'A cheap model runs first; a circuit breaker, a thrown error or a low confidence score escalates to the next tier',
      'The budget check runs before the request goes out, with separate caps for identified and anonymous callers',
    ],
    techStack: ['Swift', 'Swift Package Manager', 'GitHub Actions'],
    impact: 'A runaway loop or a burst of concurrent calls runs out of calls at the cap, because each call reserves its estimate first. The kit has no published cost benchmark, and the README says savings depend on your traffic.',
  },
  {
    id: 'signal-skills',
    title: 'signal-skills',
    subtitle: 'Agent skills that mine podcasts and reviews',
    blurb: "Six Claude Code and Codex skills that mine podcasts and reviews into cited build proposals, with a ledger so the same idea doesn't come back on the next run.",
    description: 'Six skills for Claude Code and Codex that mine podcasts and user reviews, turn the findings into cited build proposals, and render them as a report. Results build up in a ledger between runs.',
    tags: ['Agent Skills', 'Claude Code', 'Codex', 'Python'],
    category: 'ai-agents',
    demoUrl: 'https://github.com/OrenSegal/signal-skills',
    ciWorkflow: 'check-shared-files.yml',
    featured: false,
    keyFeatures: [
      'Extraction runs in batches on a cheap model. Only synthesis and judgment calls use the session model',
      'Falsifiable predictions from guests are tracked and later scored as confirmed, failed or stale',
      'review-scout uses only compliant sources, and says so where no compliant path exists',
      'signal-outreach drafts sequences and pitches and never sends anything',
    ],
    techStack: ['Python', 'Claude Code Skills', 'Codex CLI'],
    impact: 'Every proposal cites the findings behind it, and a ledger stops the same idea from coming back on each run.',
  },
  {
    id: 'blast-shield',
    records: { limitations: `${GH}/sous/tree/main/plugins/blast-shield#limits` },
    title: 'Blast Shield',
    subtitle: 'Shows what a risky command will change',
    blurb: 'Holds a risky shell command, shows what it would change and whether you can undo it, and runs it only when you press Proceed. A fork of Blast Radius, with wider coverage.',
    description: 'A Claude Code mod that holds a risky shell command, shows what it would touch and whether you can undo it, and runs it only when you press Proceed. A fork of Blast Radius, the mod Anthropic\'s DevRel team shared. The hold-and-ask design is theirs; I widened the coverage and the explanations.',
    tags: ['Claude Code', 'Mods', 'Agent Safety', 'JavaScript'],
    category: 'dev-tools',
    demoUrl: 'https://github.com/OrenSegal/sous/tree/main/plugins/blast-shield',
    ciWorkflow: 'test.yml',
    featured: false,
    keyFeatures: [
      'Measures with dry runs where the tool has one, such as git clean -n, kubectl --dry-run=client and terraform plan -destroy',
      'When a dry run fails, the pane says so and still holds the command',
      'Cancel has focus, and no answer in 10 minutes refuses the command',
    ],
    techStack: ['JavaScript', 'Claude Code mods'],
    impact: 'You see the damage before it happens. It reads command text, so the README calls it a safety net and not a permission system.',
  },
  {
    id: 'deuce',
    records: { limitations: `${GH}/sous/tree/main/plugins/deuce#limitations` },
    title: 'deuce',
    subtitle: 'Post-merge cleanup for agent worktrees',
    blurb: 'Cleans up the worktrees and branches that merged agent work leaves behind. Dry run by default, and it asks GitHub about the PR, which is the only way to see a squash merge.',
    description: 'A Claude Code plugin and CLI that removes the worktrees and branches left behind by merged agent work. The default is a dry run, and it asks GitHub about the pull request, which is the only way to see a squash merge.',
    tags: ['Claude Code', 'Plugin', 'Git', 'Python'],
    category: 'dev-tools',
    demoUrl: 'https://github.com/OrenSegal/sous/tree/main/plugins/deuce',
    ciWorkflow: 'ci.yml',
    featured: false,
    keyFeatures: [
      'Refuses on a dirty or locked worktree, commits missing from the merged PR, or a remote branch someone else pushed to',
      'Logs every applied action with the branch tip, and deuce undo --last recreates the last deleted branch',
      'The plugin pre-approves only the dry run and status; --apply always asks',
    ],
    techStack: ['Python', 'git', 'gh', 'Claude Code plugin'],
    impact: 'Merged agent branches get cleaned up without a script deleting uncommitted work.',
  },
  {
    id: 'ny-noise',
    records: { limitations: `${GH}/ny-noise#limitations` },
    title: 'ny-noise',
    subtitle: 'Where New York is loud, and next week by ZIP',
    blurb: 'A block-level model of where 1.6 million NYC 311 noise reports concentrate, a weekly forecast for 177 ZIP codes, and Wake the Block, which estimates how many people one 3 a.m. noise wakes on any street.',
    description: 'Two models kept apart on purpose. A spatial model explains where noise complaints concentrate on a ~250 m hex grid from 30 measured features of the surroundings; on held-out areas it explains 78% of deviance, against 66% from housing units alone. A forecast gives next week\'s complaints for 177 ZIP codes with 80% ranges that covered about 80% of the holdout. On the latest holdout it lost to exponential smoothing and was not ahead of repeating last week. Wake the Block is a separate decibel model over every NYC building footprint, with residents scaled to the 2020 Census, that counts who a single night-time noise would wake.',
    tags: ['Forecasting', 'Spatial modelling', 'Python', 'TypeScript', 'Data'],
    category: 'data',
    demoUrl: 'https://github.com/OrenSegal/ny-noise',
    pageUrl: 'https://ny-noise.vercel.app',
    ciWorkflow: 'ci.yml',
    featured: false,
    keyFeatures: [
      'Spatial cross-validation holds out whole ~36 km² areas, so no block is scored by a model that saw its neighbours',
      'The forecast is raced against simple baselines in the open, including the ones that beat it',
      'Wake the Block counts sleepers from footprints, roof heights and homes, with a range from measured window losses',
    ],
    techStack: ['Python', 'pandas', 'scikit-learn', 'React', 'TypeScript', 'deck.gl', 'GitHub Actions'],
    impact: 'Shows where complaints concentrate and what goes with them, and how far each model can be trusted.',
  },
  {
    // closed source on purpose: no demoUrl, so nothing claims a repo you can open
    id: 'liner-notes',
    title: 'liner notes',
    subtitle: 'Ten years of listening, told so the claims can be checked',
    blurb: 'A decade of my Spotify history as a story you tap through. Drop your own export and it is read in your browser, never uploaded.',
    description: 'A personal project. My extended streaming history is cleaned on my own machine, summed to months or coarser, and published as a static site: one record for each year and several that cut across them. A second implementation in JavaScript runs the measures on a visitor\'s own Spotify or ListenBrainz export in the browser. Genres and countries come from MusicBrainz and cover only part of the listening, and the methods page says how much. The source is private.',
    tags: ['Data', 'DuckDB', 'Python', 'React', 'Browser-only'],
    category: 'data',
    pageUrl: 'https://liner-notes-307.pages.dev/',
    featured: false,
    keyFeatures: [
      'Plays from two devices at once are counted once',
      'Many of the written claims in the notes are checked by tests against the data',
      'Eras are found by change-point search and kept where the boundary holds across settings',
      'Two listeners can compare top artists through a link that carries the summary after the #, so no server holds it',
      'A methods page lists coverage by year and the places it can be wrong',
    ],
    techStack: ['Python', 'DuckDB', 'JavaScript', 'React', 'Vite'],
    impact: 'Turns a one-number yearly recap into something a person can question.',
  },
]

export const getFeaturedProjects = () => projects.filter(p => p.featured)

export const getProjectsByCategory = (category: string) =>
  projects.filter(p => p.category === category)

export const getProjectById = (id: string) =>
  projects.find(p => p.id === id)
