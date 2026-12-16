# Architecture

How the site is built. `SPEC.md` (in the repo root) says **what** the site does; these docs say **how**. AI keeps them up to date in the same change as the code.

| Doc | Covers |
|---|---|
| [components.md](components.md) | React component tree: parent and child components and what each one does |
| [styling.md](styling.md) | Theme, layout and design decisions |
| [deployment.md](deployment.md) | Build tooling and GitHub Pages deployment |

**Current state:** the foundation is in place: a React and TypeScript app built with Vite, a GitHub Actions workflow that deploys it to GitHub Pages, and the gist images. The page itself is still a placeholder. Styling hasn't started.
