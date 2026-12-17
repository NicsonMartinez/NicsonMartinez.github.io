// Featured work: the case studies (R-011, R-016). The full write-ups are the Markdown files next to
// this one, word for word from the gists (title moved into `title` below, and
// the note moved below the tech line). The site is the source of truth (D-007).
import decoupling from './case-studies/decoupling-diagnostics-tool.md?raw';
import specDriven from './case-studies/spec-driven-development.md?raw';
import sovereign from './case-studies/sovereign-cloud-data-platform.md?raw';
import type { CaseStudySlug } from './case-study-slugs';

export type CaseStudy = {
  slug: CaseStudySlug;
  // Where the work comes from, shown as a tag on the card (R-011c).
  tag: string;
  title: string;
  // Main technologies, shown under the card title (R-011d). Based on the write-up's tech line.
  tech: string[];
  // Card summary on the home page (R-011): the problem, what I did, the headline result.
  problem: string;
  whatIDid: string;
  result: string;
  markdown: string;
};

// Newest first (D-019).
export const caseStudies: CaseStudy[] = [
  {
    slug: 'spec-driven-development',
    tag: 'Microsoft',
    title: 'Spec-Driven Development: An Agentic Workflow That Keeps Engineers in the Loop',
    tech: ['Claude Code', 'GitHub Copilot CLI', 'React', 'TypeScript', 'GitHub Actions'],
    problem:
      'AI coding agents forget what they built between sessions, and their large changes are hard for engineers to understand and review.',
    whatIDid:
      'Built a spec-driven workflow at Microsoft, with one spec per metric, then used it to build the site you\'re reading with Claude Code: the engineer steers through the spec, and the AI does the building.',
    result:
      'Engineers review a short, readable spec instead of every line of code, and context carries over between AI sessions.',
    markdown: specDriven,
  },
  {
    slug: 'sovereign-cloud-data-platform',
    tag: 'Microsoft',
    title: 'Taking a 2-Billion-Row Data Platform to Sovereign Clouds',
    tech: ['C#', 'Infrastructure as Code (IaC)', 'Azure Synapse', 'ADLS', 'Spark', 'Azure Data Explorer (Kusto)', 'Azure DevOps CI/CD'],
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
    tech: ['C#', 'React', 'Microsoft Entra ID', 'Cosmos DB', 'Azure Data Explorer (Kusto)'],
    problem:
      "Engineers diagnosing Microsoft Teams call issues relied on a partner team's tool and server to reach our own diagnostics data, and every change on their side could break ours.",
    whatIDid:
      "Built our own React front end and C# web API, then removed the partner team's server from the path, taking over authentication (Entra ID, managed identities) and audit logging.",
    result: 'Partner-caused breaking issues went from about 10 a year to zero.',
    markdown: decoupling,
  },
];

// Shown under the Featured work heading (R-011a).
export const featuredWorkNote =
  "The Microsoft case studies are high-level descriptions of my own work, written from memory. They don't include internal data or documents.";

export function findCaseStudy(slug: string | undefined) {
  return caseStudies.find((study) => study.slug === slug);
}
