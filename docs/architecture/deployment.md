# Deployment

## Build tooling (R-001)

- **Vite** builds the React and TypeScript app into `dist/`. Why: it's the standard lightweight setup for a React and TypeScript site that doesn't need a server, and it's fast both while developing and when building.
- **Node 24** is used locally and in the deploy workflow.
- Commands:
  - `npm install` once, to install dependencies.
  - `npm run dev` runs the site locally at http://localhost:5173 and reloads on every change.
  - `npm run build` type-checks with TypeScript, then builds into `dist/`.
  - `npm run preview` serves the built `dist/` folder locally.

## Deploying (R-002)

`.github/workflows/deploy.yml` runs on every push to `main` (and can be run by hand from the Actions tab):

1. Installs dependencies with `npm ci`.
2. Works out the **base path** from the repo name (see below) and builds.
3. Uploads `dist/` and deploys it with GitHub Pages.

GitHub Pages must be set to **Source: GitHub Actions** (Settings → Pages).

## Base path

GitHub serves a repo's site from a sub-path unless the repo is named `<owner>.github.io`:

| Repo name | Site address | Base path |
|---|---|---|
| `new-portfolio` (while previewing) | https://nicsonmartinez.github.io/new-portfolio/ | `/new-portfolio/` |
| `NicsonMartinez.github.io` (after the switch) | https://nicsonmartinez.github.io/ | `/` |

The workflow sets the `BASE_PATH` environment variable from the repo name, and `vite.config.ts` reads it. Why: renaming this repo to `NicsonMartinez.github.io` at the switch (R-004) then needs no code change. When `BASE_PATH` isn't set, as in local development, the base path is `/`. Links to files in `public/` should go through `import.meta.env.BASE_URL` so they work under both paths.

## Card diagrams

The `cardDiagramImages` plugin in `vite.config.ts` draws each Featured work card's diagram (listed in `src/content/card-diagrams.ts`) with Mermaid during the build, in light and dark versions, and hands them to the app as the module `virtual:card-diagrams` (typed in `src/virtual-modules.d.ts`). Why: the home page shows plain SVG images and never downloads Mermaid, which is large. It runs in `npm run dev` too; restart the dev server after changing `vite.config.ts`.

## Page addresses

GitHub Pages only serves files that exist, so opening `/new-portfolio/resume/` directly (or refreshing it) would normally give a 404. The `pageFiles` plugin in `vite.config.ts` fixes this after each build:

- It copies `dist/index.html` to `dist/<route>/index.html` for every path in `pageRoutes` (`resume`, plus `case-studies/<slug>` for each slug in `src/content/case-study-slugs.ts`), so each page address has a real file. The app loads and the router shows the right page.
- It also copies `index.html` to `dist/404.html`, so any other address still loads the app (which shows the home page).

Keep `pageRoutes` in sync with the routes in `src/App.tsx`. Case study pages are added automatically from the slug list, so a new case study needs no change here.

## Gist images (R-003)

`public/images/management-portal/` and `public/images/travelscrape/` are copied unchanged from the 2019 site's repo. Vite copies `public/` into the build as-is, so after the switch they're served at the same addresses the gists already use, such as `https://nicsonmartinez.github.io/images/travelscrape/step-01.png`. Don't rename or move these files.

## The switch to nicsonmartinez.github.io (R-004)

*Not done yet.* Planned steps:

1. Confirm the new site is complete and R-003 is done.
2. Rename the 2019 repo from `NicsonMartinez.github.io` to `portfolio-2019`. The main address goes offline at this point, so do steps 2 and 3 back to back.
3. Rename this repo from `new-portfolio` to `NicsonMartinez.github.io`.
4. Run the deploy workflow (push to `main` or run it by hand). It detects the new name and builds with base path `/`.
5. Check the main address and a gist image, then make `portfolio-2019` private or archive it.
6. Update the local clone's remote: `git remote set-url origin https://github.com/NicsonMartinez/NicsonMartinez.github.io.git`.
