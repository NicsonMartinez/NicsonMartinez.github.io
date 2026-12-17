// The diagram shown on each Featured work card (R-011b). No imports, so
// vite.config.ts can read it and draw the diagrams at build time.
//
// - `fromFile` + `block`: reuse a diagram from a write-up (block 0 is the first
//   ```mermaid block in that file), so the card and the page share one source.
// - `code`: a diagram written just for the card.
export type CardDiagram = { fromFile: string; block: number } | { code: string };

export const cardDiagrams: Record<string, CardDiagram> = {
  // The workflow: the engineer steers through the spec, the agent builds.
  'spec-driven-development': { fromFile: 'spec-driven-development.md', block: 0 },
  // The deployment diagram: one codebase, a stage per cloud.
  'sovereign-cloud-data-platform': { fromFile: 'sovereign-cloud-data-platform.md', block: 1 },
  // Phase 2: the design after decoupling.
  'decoupling-diagnostics-tool': { fromFile: 'decoupling-diagnostics-tool.md', block: 2 },
};
