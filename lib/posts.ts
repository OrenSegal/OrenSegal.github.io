import type { ThemeId } from '@/lib/themes'

export const posts: { href: string; title: string; summary: string; theme: ThemeId }[] = [
  {
    href: '/writing/rootcause-benchmark/',
    theme: 'ai',
    title: "The benchmark that didn't pick a winner",
    summary:
      '525 graded runs of rootcause across seven settings. Cost per solved incident varied 25x; pass rates of 77-84% showed no detected difference, though gaps under about 13-19 points would not have been detected.',
  },
  {
    href: '/writing/checks-that-could-not-fail/',
    theme: 'evals',
    title: "Three checks that passed when they shouldn't have",
    summary:
      'A concurrency test on one connection, a citation matcher that forgave the wrong words, and an eval job that graded its own answers. Before trusting a check, make it fail.',
  },
  {
    href: '/writing/reshet-pricing-model/',
    theme: 'data',
    title: 'Getting a pricing model adopted at Reshet 13',
    summary:
      'An ad-pricing regression that optimized commercial breaks for rating, and the work with the commercial team until they set prices from it.',
  },
]
