# Components

## File layout

```
index.html                  ← page shell; sets the theme before drawing; loads src/main.tsx
src/
  main.tsx                  ← entry point: loads global styles and mounts <App /> into #root
  App.tsx                   ← root component: page layout
  theme.ts                  ← useTheme hook: light/dark state, system setting, saved choice
  content/
    profile.ts              ← name, title, summary and links, from the resume
  components/
    Header.tsx / .css       ← top bar
    ThemeToggle.tsx / .css  ← light/dark switch button
    Intro.tsx / .css        ← intro section
  styles/
    theme.css               ← color and font tokens for both themes
    global.css              ← base styles, focus styles, layout container
public/                     ← copied into the build unchanged (gist images, later the resume PDF)
```

## Component tree

```
App                         ← calls useTheme(); lays out the page
├── skip link               ← "Skip to content", visible on keyboard focus (R-021)
├── Header                  ← site name (links to the top) and the theme toggle
│   └── ThemeToggle         ← the light/dark button (R-031)
└── <main>
    └── Intro               ← title, name, summary, LinkedIn and GitHub buttons (R-010)
```

## Responsibilities

| Component | Requirements | Notes |
|---|---|---|
| `App` | R-031 | Owns the theme via `useTheme` and passes it down to `Header`. |
| `Header` | R-031 | Receives `theme` and `onToggleTheme` as props. Navigation links go here as sections are added. |
| `ThemeToggle` | R-031 | Stateless: shows a moon in light mode and a sun in dark mode, and calls `onToggle` when clicked. |
| `Intro` | R-010 | Reads its text from `content/profile.ts`. The resume link is added with R-018 (D-016). |

## Content

Text that appears on the site lives in `src/content/`, not inside components, so it can be updated without touching layout code. Content comes from the resume or the case study gists only; don't add facts that aren't in them.
