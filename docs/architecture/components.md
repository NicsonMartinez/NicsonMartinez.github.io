# Components

## File layout

```
index.html                  ← page shell; sets the theme before drawing; loads src/main.tsx
src/
  main.tsx                  ← entry point: loads global styles and mounts <App /> into #root
  App.tsx                   ← root component: router, page layout, routes
  theme.ts                  ← useTheme hook: light/dark state, system setting, saved choice
  diagram-theme.ts          ← Mermaid colors for both themes (shared with vite.config.ts)
  virtual-modules.d.ts      ← types for the build-time card diagrams
  content/
    profile.ts              ← name, title, summary, links and the footer line
    resume.ts               ← full resume content (summary, skills, roles, education, PDF name)
    caseStudies.ts          ← case study titles, tags, card summaries, order, and the Featured work note
    card-diagrams.ts        ← which diagram each Featured work card shows
    case-study-slugs.ts     ← case study page addresses (also read by vite.config.ts)
    case-studies/*.md       ← the full case study write-ups, from the gists
  pages/
    HomePage.tsx            ← home page (address: /)
    ResumePage.tsx / .css   ← resume page (address: /resume)
    CaseStudyPage.tsx / .css ← a case study (address: /case-studies/<slug>)
  components/
    Header.tsx / .css       ← top bar
    ThemeToggle.tsx / .css  ← light/dark switch button
    Intro.tsx / .css        ← intro section
    Contact.tsx / .css      ← Get in touch section
    Footer.tsx / .css       ← the line at the bottom of every page
    CaseStudies.tsx / .css  ← the Featured work section: a card per case study, with diagrams
    MermaidDiagram.tsx      ← draws a diagram from Mermaid text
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
| `/` | `HomePage` | R-010, R-011, R-015 |
| `/resume` | `ResumePage` | R-018, R-019 |
| `/case-studies/<slug>` | `CaseStudyPage` | R-016 (an unknown slug shows the home page) |
| anything else | `HomePage` | |

- The router's `basename` is `import.meta.env.BASE_URL`, so addresses work under any base path. Since the switch (R-004) it is `/`.
- Each page sets the browser tab title when it opens.
- `ScrollToTop` in `App.tsx` scrolls to the top whenever the page changes.
- `CaseStudyPage` is loaded only when a case study is opened (`React.lazy`), so the home page doesn’t download the Markdown and diagram code.
- A link to `/#featured-work` scrolls to that section (`ScrollToTop` handles the `#`).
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
    │   ├── Intro           ← photo, title, name, summary, and Resume, LinkedIn and GitHub buttons (R-010, R-010a)
    │   ├── CaseStudies     ← Featured work: the note, then a card per case study, newest first (R-011, R-011a, R-011b, D-019)
    │   └── Contact         ← Get in touch: a line, then the email and LinkedIn addresses as text links (R-015)
    ├── CaseStudyPage       ← at /case-studies/<slug>: back link, "Featured work" label, title, then the write-up (R-016)
    │   └── MermaidDiagram  ← one per diagram in the write-up
    └── ResumePage          ← at /resume: header with contact links and the PDF download,
                              then summary, core skills, experience and education
└── Footer                  ← on every page: how the site was built, with a link (R-022)
```

## Responsibilities

| Component | Requirements | Notes |
|---|---|---|
| `App` | R-031 | Owns the theme via `useTheme` and passes it to `Header`. Defines the routes. |
| `Header` | R-031 | Receives `theme` and `onToggleTheme` as props. Navigation links go here as sections are added. |
| `ThemeToggle` | R-031 | Stateless: shows a moon in light mode and a sun in dark mode, and calls `onToggle` when clicked. |
| `Intro` | R-010, R-010a | Reads its text from `content/profile.ts`. The Resume button links to `/resume`. The photo is `public/images/nicson-martinez.jpg`, a 480×480 square shown as a circle: beside the text on wide screens, above it under 760px. The name stays on one line. |
| `Contact` | R-015 | Reads the line and links from `content/profile.ts`. The email address is written out and links to `mailto:`, so visitors can copy it or click it. |
| `Footer` | R-022 | Reads its line from `content/profile.ts`. Links to the spec-driven case study; on that page (checked with `useLocation`) it links to the site's repo instead, so it never links to the page it's on. |
| `CaseStudies` | R-011, R-011a, R-011b | Reads `content/caseStudies.ts`. The whole card is clickable (the title link is stretched over it). Each card's diagram comes from `virtual:card-diagrams` (drawn at build time, see `deployment.md`); it's hidden from screen readers because the card text already says what it shows. |
| `CaseStudyPage` | R-016, R-016a, R-021 | Renders the write-up with `react-markdown` (plus `remark-gfm`). Code blocks marked `mermaid` become `MermaidDiagram`s, each named by the caption line that follows it in the write-up; links to other sites open in a new tab. File names that are links are shown bolder so they read as links. |
| `MermaidDiagram` | R-016, R-021 | Loads Mermaid only when needed, draws the diagram in the site’s colors, and redraws on theme change. If drawing fails it shows the diagram text instead. The drawing gets its caption as `aria-label` for screen readers. While the diagram is wider than its box (on phones), the box is focusable so keyboard users can scroll it with the arrow keys. |
| `ResumePage` | R-018, R-019 | Reads everything from `content/resume.ts`. The download link points to `<base>/Nicson_Martinez_Resume.pdf` in `public/`. |

## Content

Text that appears on the site lives in `src/content/`, not inside components, so it can be updated without touching layout code. Content comes from the resume or the case study gists only; don't add facts that aren't in them.

- `resume.ts` mirrors the resume gist, minus the "Targeting…" sentence (D-017). When the resume changes, update the gist, `resume.ts` and `public/Nicson_Martinez_Resume.pdf` together. Keep the PDF's published name without a date (D-018).

### Case studies

- The spec-driven write-up links to the site's own repo (`SPEC.md`, `CLAUDE.md`, `docs/architecture/`, the resume page's pull request and the merged pull requests) as proof that the workflow built this site (R-016a). Its "more than a dozen pull requests" counts merged pull requests; update it if the count passes a new round number.
- Each write-up in `content/case-studies/` is the gist text word for word, with three layout changes: the title moved into `caseStudies.ts` (the page shows it as the heading), the note moved below the tech line, and the gist's "Read it on my site" line (R-017) left out.
- The card summaries (problem, what I did, result) in `caseStudies.ts` restate the write-up; they don’t add facts.
- Since the site is the source of truth (D-007), edit the Markdown here first, then copy changes to the gist.
- The section is called **Featured work** on the site; in code and addresses the items are still case studies (`/case-studies/<slug>`).
- Each card lists its main technologies (`tech`) as small outlined chips under the title (R-011d, D-022). They're based on the tech line at the top of the write-up, and the spec lists any additions.
- Each card has a `tag` saying where the work comes from (R-011c, D-021), shown as a filled pill above the title.
- Cards go newest first (D-019): the order of the `caseStudies` array is the order on the page.
- **Adding a case study:** add its slug to `case-study-slugs.ts`, its Markdown file to `case-studies/`, an entry in `caseStudies.ts` (in date order), and its card diagram in `card-diagrams.ts` (usually a `fromFile` + `block` reference to one of its own diagrams).

## Libraries

| Library | Why |
|---|---|
| `react-router` | Real page addresses that can be shared and bookmarked. |
| `react-markdown` + `remark-gfm` | Keeps the case studies as Markdown, the same format as the gists, so they stay easy to edit and compare. Renders safely without raw HTML. |
| `mermaid` | The diagrams were written in Mermaid for the gists; drawing them from the same text keeps one source and lets them follow the site’s light and dark colors. |
