import type { Project } from '@/lib/projects'

// The four kinds of work on this site. Each one shows its evidence in its own form:
// AI as a diagram of the system, evals as the run report, data as a chart, full stack
// as the code. The order here is the order everywhere.
export type ThemeId = 'ai' | 'evals' | 'data' | 'code'

export const THEMES: { id: ThemeId; name: string; what: string; shown: string }[] = [
  { id: 'ai', name: 'AI', what: 'Agents and model routing.', shown: 'Each answer is drawn as the system that ran.' },
  { id: 'evals', name: 'Evals', what: 'Tests for the agent, and tests for those tests.', shown: 'The answer is the run report.' },
  { id: 'data', name: 'Data', what: 'Pricing and forecasting for a business.', shown: 'Each answer is a chart of the published numbers.' },
  { id: 'code', name: 'Full stack', what: 'Software other people install and run.', shown: 'The answer is the code and the test that holds it.' },
]

const BY_CATEGORY: Record<Project['category'], ThemeId> = {
  'ai-agents': 'ai',
  evals: 'evals',
  data: 'data',
  'ai-infra': 'code',
  'dev-tools': 'code',
}

export const themeOf = (p: Project): ThemeId => BY_CATEGORY[p.category]
