import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { cardDiagrams } from './src/content/card-diagrams.ts';
import { caseStudySlugs } from './src/content/case-study-slugs.ts';
import { diagramConfig, type DiagramTheme } from './src/diagram-theme.ts';

// Pages other than the home page. Keep in sync with the routes in src/App.tsx.
const pageRoutes = ['resume', ...caseStudySlugs.map((slug) => `case-studies/${slug}`)];

// GitHub Pages only serves files that exist. Copying index.html to
// <route>/index.html lets each page address load directly (and on refresh).
// 404.html catches anything else and lets the app handle it.
function pageFiles(): Plugin {
  return {
    name: 'page-files',
    apply: 'build',
    closeBundle() {
      const dist = 'dist';
      const index = join(dist, 'index.html');
      for (const route of pageRoutes) {
        mkdirSync(join(dist, route), { recursive: true });
        copyFileSync(index, join(dist, route, 'index.html'));
      }
      copyFileSync(index, join(dist, '404.html'));
    },
  };
}

// Draws each Featured work card's diagram (R-011b) once, at build time, as SVG
// in light and dark versions. The home page then shows plain images and never
// loads Mermaid. Components import the result from "virtual:card-diagrams".
function cardDiagramImages(): Plugin {
  const id = 'virtual:card-diagrams';
  const resolvedId = '\0' + id;
  const writeUps = resolve('src', 'content', 'case-studies');

  function diagramCode(key: string): string {
    const diagram = cardDiagrams[key];
    if ('code' in diagram) return diagram.code;
    const markdown = readFileSync(join(writeUps, diagram.fromFile), 'utf8').replace(/\r\n/g, '\n');
    const blocks = [...markdown.matchAll(/```mermaid\n([\s\S]*?)```/g)].map((match) => match[1]);
    const code = blocks[diagram.block];
    if (!code) throw new Error(`No mermaid block ${diagram.block} in ${diagram.fromFile}`);
    return code;
  }

  return {
    name: 'card-diagrams',
    resolveId(source) {
      return source === id ? resolvedId : undefined;
    },
    async load(loadedId) {
      if (loadedId !== resolvedId) return undefined;
      const { default: mermaid } = await import('mermaid');
      mermaid.initialize({ startOnLoad: false });
      const images: Record<string, Record<DiagramTheme, string>> = {};
      for (const key of Object.keys(cardDiagrams)) {
        const diagram = cardDiagrams[key];
        if ('fromFile' in diagram) this.addWatchFile(join(writeUps, diagram.fromFile));
        const code = diagramCode(key);
        const draw = async (theme: DiagramTheme) =>
          (await mermaid.render(`card-${key}-${theme}`, code, { config: diagramConfig(theme) })).svg;
        images[key] = { light: await draw('light'), dark: await draw('dark') };
      }
      return `export default ${JSON.stringify(images)};`;
    },
  };
}

// The site is served from a sub-path while it's previewed at
// nicsonmartinez.github.io/new-portfolio/, and from the root once this repo
// becomes NicsonMartinez.github.io. The deploy workflow sets BASE_PATH from the
// repo name, so the switch (R-004) needs no code change.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), cardDiagramImages(), pageFiles()],
});
