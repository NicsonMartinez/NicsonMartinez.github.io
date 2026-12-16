# Components

## File layout

```
index.html                  ← page shell; sets the theme before drawing; loads src/main.tsx
src/
  main.tsx                  ← entry point: loads global styles and mounts <App /> into #root
  App.tsx                   ← root component: router, page layout, routes
  theme.ts                  ← useTheme hook: light/dark state, system setting, saved choice
  content/
    profile.ts              ← name, title, summary and links, from the resume
    resume.ts               ← full resume content (summary, skills, roles, education, PDF name)
  pages/
    HomePage.tsx            ← home page (address: /)
    ResumePage.tsx / .css   ← resume page (address: /resume)
  components/
    Header.tsx / .css       ← top bar
    ThemeToggle.tsx / .css  ← light/dark switch button
    Intro.tsx / .css        ← intro section
  styles/
    theme.css               ← color and font tokens for both themes
    global.css              ← base styles, focus styles, layout container
    buttons.css             ← shared pill buttons
public/                     ← copied into the build unchanged (gist images, resume PDF)
```

## Pages and routing

Pages use **React Router** (`react-router`). Why: it's the standard routing library for React, and it gives each page a real address (`/resume`) that can be shared or bookmarked.

| Address | Page | Requirements |
|---|---|---|
| `/` | `HomePage` | R-010 (more home sections to come) |
| `/resume` | `ResumePage` | R-018, R-019 |
| anything else | `HomePage` | |

- The router's `basename` is `import.meta.env.BASE_URL`, so addresses work under `/new-portfolio/` now and `/` after the switch.
- Each page sets the browser tab title when it opens.
- `ScrollToTop` in `App.tsx` scrolls to the top whenever the page changes.
- **Adding a page:** add a `<Route>` in `App.tsx` *and* its path to `pageRoutes` in `vite.config.ts` (see `deployment.md` for why).

## Component tree

```
App                         ← calls useTheme(); sets up the router
├── ScrollToTop             ← scrolls to the top on page change
├── skip link               ← "Skip to content", visible on keyboard focus (R-021)
├── Header                  ← site name (links home) and the theme toggle
│   └── ThemeToggle         ← the light/dark button (R-031)
└── <main>
    ├── HomePage            ← at /
    │   └── Intro           ← title, name, summary, and Resume, LinkedIn and GitHub buttons (R-010)
    └── ResumePage          ← at /resume: header with contact links and the PDF download,
                              then summary, core skills, experience and education
```

## Responsibilities

| Component | Requirements | Notes |
|---|---|---|
| `App` | R-031 | Owns the theme via `useTheme` and passes it to `Header`. Defines the routes. |
| `Header` | R-031 | Receives `theme` and `onToggleTheme` as props. Navigation links go here as sections are added. |
| `ThemeToggle` | R-031 | Stateless: shows a moon in light mode and a sun in dark mode, and calls `onToggle` when clicked. |
| `Intro` | R-010 | Reads its text from `content/profile.ts`. The Resume button links to `/resume`. |
| `ResumePage` | R-018, R-019 | Reads everything from `content/resume.ts`. The download link points to `<base>/Nicson_Martinez_Resume.pdf` in `public/`. |

## Content

Text that appears on the site lives in `src/content/`, not inside components, so it can be updated without touching layout code. Content comes from the resume or the case study gists only; don't add facts that aren't in them.

- `resume.ts` mirrors the resume gist, minus the "Targeting…" sentence (D-017). When the resume changes, update the gist, `resume.ts` and `public/Nicson_Martinez_Resume.pdf` together. Keep the PDF's published name without a date (D-018).
