// The parts of the home page that are about the person, not one project.
// Experience follows public/resume.pdf, less Shelfie's measured results, which stay off the
// site until the app is finished. Change the two together.

export const EMAIL = 'orenssegal@gmail.com'
export const GH = 'https://github.com/OrenSegal'
export const LINKEDIN = 'https://linkedin.com/in/oren-segal'

export const experience: { when: string; role: string; org: string; where: string; points: string[] }[] = [
  {
    when: '2025 to now',
    role: 'Founder and full-stack AI engineer',
    org: 'Shelfie, a pre-launch iOS kitchen app',
    where: 'New York',
    points: [
      'Own the architecture of an iOS app and backend that turn a camera walk-through of a kitchen into a live inventory.',
      'Put recognition on the phone first, with a cloud model only for the rest.',
      'Built a scripted replay eval that fails CI when a change loses recall or precision, adds duplicates or costs more.',
      'Routed cloud model calls through one gateway with per-user and global daily limits and a circuit breaker.',
    ],
  },
  {
    when: '2025 to now',
    role: 'Analytics engineer, part-time',
    org: 'KashCash, a consumer transactions business',
    where: 'Remote',
    points: [
      'Replaced a manual spreadsheet routine with an automated daily pipeline, forecast and anomaly dashboard.',
      'Traced a sharp sales drop to ten accounts, and the owner changed how they are managed.',
      'Found the dashboard overstated its forecast confidence, and replaced the claim with the measured rate.',
    ],
  },
  {
    when: '2023 to 2025',
    role: 'Moved to New York and retrained in AI/ML',
    org: 'Certificates',
    where: 'New York',
    points: ['Duke MLOps and LLMOps, Microsoft AI and ML Engineering, Break Into Data Agent Engineering, and DeepLearning.AI Deep Learning.'],
  },
  {
    when: '2018 to 2023',
    role: 'Senior Data Analyst for most of five years',
    org: 'Reshet 13, a national TV network',
    where: 'Tel Aviv',
    points: [
      'Replaced rule-of-thumb ad prices with a regression, built with the commercial team, that also placed ads by rating and viewer drop-off. Per-ad revenue rose 17% in its first year, FY2022.',
      'Built the forecasting model that became the standard input for content acquisition and greenlight decisions, and the Power BI analytics the C-suite used.',
      'Replaced 70+ weekly Excel reports with pandas and SQL pipelines the network and its news company adopted, saving an estimated 70 hours a week. Mentored four analysts through the rollout.',
    ],
  },
]

export const stack = [
  'Python', 'TypeScript', 'Swift', 'SQL', 'Postgres', 'pgvector', 'SQLite', 'Bash',
  'Claude API', 'Claude Code', 'Gemini API', 'MCP', 'OpenTelemetry', 'GitHub Actions',
  'pandas', 'scikit-learn', 'BigQuery', 'Looker Studio', 'regression and forecasting', 'bootstrap intervals and power analysis',
]

// Own work only. Each item links to the file or folder in a public repo.
export const toolkit: { label: string; items: { name: string; href: string }[] }[] = [
  {
    label: 'Hooks',
    items: [
      { name: 'sous guard', href: `${GH}/sous/blob/main/hooks/sous-guard.sh` },
      { name: 'scoped edit lock', href: `${GH}/sous/blob/main/plugins/scoped/hooks/pretool-enforce.mjs` },
    ],
  },
  {
    label: 'Skills',
    items: [
      { name: 'signal-scout', href: `${GH}/signal-scout/tree/main/skills/signal-scout` },
      { name: 'test-audit', href: `${GH}/sous/tree/main/skills/test-audit` },
      { name: 'deuce', href: `${GH}/sous/tree/main/plugins/deuce/skills` },
      { name: 'podcast', href: `${GH}/signal-skills/tree/main/plugins/podcast` },
      { name: 'review-scout', href: `${GH}/signal-skills/tree/main/plugins/review-scout` },
      { name: 'ideation', href: `${GH}/signal-skills/tree/main/plugins/ideation` },
    ],
  },
  {
    label: 'MCP servers',
    items: [
      { name: 'rootcause telemetry', href: `${GH}/rootcause/blob/main/src/rootcause/adapters/mcp_telemetry.py` },
      { name: 'scoped', href: `${GH}/sous/blob/main/plugins/scoped/bin/scoped-mcp` },
    ],
  },
  {
    label: 'Commands and subagents',
    items: [
      { name: 'sous commands', href: `${GH}/sous/tree/main/commands` },
      { name: 'sous-reviewer', href: `${GH}/sous/blob/main/agents/sous-reviewer.md` },
    ],
  },
  {
    label: 'Mods',
    items: [
      { name: 'blast-shield (fork)', href: `${GH}/sous/tree/main/plugins/blast-shield` },
      { name: 'sous handoff', href: `${GH}/sous/tree/main/mods/handoff` },
    ],
  },
  {
    label: 'Agent loop and evals',
    items: [
      { name: 'framework-free loop', href: `${GH}/rootcause/blob/main/src/rootcause/application/agent.py` },
      { name: 'litmus result', href: `${GH}/rootcause/blob/main/results/litmus/2026-10-15.md` },
      { name: 'sous evals', href: `${GH}/sous/tree/main/evals` },
      { name: 'cited evals', href: `${GH}/cited/tree/main/evals` },
    ],
  },
]

// The six projects the home page shows in full. The rest are listed by name under them.
export const FEATURED = ['rootcause', 'sous', 'litmus', 'cited', 'signal-scout', 'ny-noise']
