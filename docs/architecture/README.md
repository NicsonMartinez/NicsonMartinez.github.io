# Architecture

How the site is built. `SPEC.md` (in the repo root) says **what** the site does; these docs say **how**. AI keeps them up to date in the same change as the code.

| Doc | Covers |
|---|---|
| [components.md](components.md) | React component tree: parent and child components and what each one does |
| [styling.md](styling.md) | Theme, layout and design decisions |
| [deployment.md](deployment.md) | Build tooling and GitHub Pages deployment |

**Current state:** a React and TypeScript app built with Vite, deployed to GitHub Pages by a GitHub Actions workflow. The design system is in place (colors, fonts, light and dark mode with a toggle). The home page has the intro and the Featured work cards (each with a diagram). Each case study has its own page with its diagrams, and the resume page has a PDF download. The home page is complete: intro, Featured work and Get in touch (skills, experience and earlier work were dropped, D-022 and D-023).
