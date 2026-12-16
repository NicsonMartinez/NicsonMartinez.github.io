import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Pages other than the home page. Keep in sync with the routes in src/App.tsx.
const pageRoutes = ['resume'];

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

// The site is served from a sub-path while it's previewed at
// nicsonmartinez.github.io/new-portfolio/, and from the root once this repo
// becomes NicsonMartinez.github.io. The deploy workflow sets BASE_PATH from the
// repo name, so the switch (R-004) needs no code change.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), pageFiles()],
});
