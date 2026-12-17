// Case study page addresses (/case-studies/<slug>). Kept in a file with no other
// imports so vite.config.ts can read it too and write a page file for each one.
export const caseStudySlugs = [
  'spec-driven-development',
  'sovereign-cloud-data-platform',
  'decoupling-diagnostics-tool',
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
