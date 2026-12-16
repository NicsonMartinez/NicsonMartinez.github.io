// Featured work: the case studies (R-011, R-016). The full write-ups are the Markdown files next to
// this one, word for word from the gists (title moved into `title` below, and
// the note moved below the tech line). The site is the source of truth (D-007).
import decoupling from './case-studies/decoupling-diagnostics-tool.md?raw';
import sovereign from './case-studies/sovereign-cloud-data-platform.md?raw';
import type { CaseStudySlug } from './case-study-slugs';

export type CaseStudy = {
  slug: CaseStudySlug;
  // Where the work comes from, shown as a tag on the card (R-011c).
  tag: string;
  title: string;
  // Card summary on the home page (R-011): the problem, what I did, the headline result.
  problem: string;
  whatIDid: string;
  result: string;
  markdown: string;
};

// Newest first (D-019).
export const caseStudies: CaseStudy[] = [
  {
    slug: 'sovereign-cloud-data-platform',
    tag: 'Microsoft',
    title: 'Taking a 2-Billion-Row Data Platform to Sovereign Clouds',
    problem:
      'A data platform processing about 2 billion rows a day had to expand to new sovereign clouds, including China and air-gapped clouds, each with its own endpoints, approval processes and access rules.',
    whatIDid:
      'Automated Synapse workspace provisioning, reorganized the infrastructure as code, and added deployment stages for each new cloud.',
    result: 'Setting up a new cloud went from about 1–1.5 months to about a week.',
    markdown: sovereign,
  },
  {
    slug: 'decoupling-diagnostics-tool',
    tag: 'Microsoft',
    title: "Decoupling a Call-Diagnostics Tool from a Partner Team's Service",
    problem:
      "Engineers diagnosing Microsoft Teams call issues relied on a partner team's tool and server to reach our own diagnostics data, and every change on their side could break ours.",
    whatIDid:
      "Built our own React front end and C# web API, then removed the partner team's server from the path, taking over authentication (Entra ID, managed identities) and audit logging.",
    result: 'Partner-caused breaking issues went from about 10 a year to zero.',
    markdown: decoupling,
  },
];

// The third case study (D-011): shown as "coming soon", last until it's
// published (D-019). Its card diagram is in card-diagrams.ts.
export const upcomingCaseStudy = {
  key: 'spec-driven-development',
  tag: 'Microsoft → this site',
  title: 'Spec-Driven Development: Rebuilding This Site',
  description:
    'A spec-driven workflow I built at Microsoft, now applied to rebuilding this site: a spec that both people and AI coding agents keep up to date.',
};

export function findCaseStudy(slug: string | undefined) {
  return caseStudies.find((study) => study.slug === slug);
}
