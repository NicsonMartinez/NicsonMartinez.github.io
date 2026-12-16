import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from a sub-path while it's previewed at
// nicsonmartinez.github.io/new-portfolio/, and from the root once this repo
// becomes NicsonMartinez.github.io. The deploy workflow sets BASE_PATH from the
// repo name, so the switch (R-004) needs no code change.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
});
