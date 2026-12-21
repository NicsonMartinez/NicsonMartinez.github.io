# Styling

## Approach

Plain CSS, no framework. Each component has its own CSS file next to it (for example `Intro.tsx` and `Intro.css`), imported by that component. Class names follow a simple block/element pattern (`intro`, `intro__name`) to avoid clashes.

Shared styles live in `src/styles/`:

| File | Contains |
|---|---|
| `theme.css` | Color, font and size tokens (CSS custom properties) for both themes |
| `global.css` | Base element styles, focus styles, the skip link, the `.container` layout and the theme-switch fade |
| `buttons.css` | Shared pill buttons: `.button` plus `.button--primary` (filled) or `.button--secondary` (outline) |

`.container` sets its padding with a shorthand, so a page that needs extra top or bottom padding on the same element uses a two-class selector (for example `.resume.container`) to win over it.

## Colors (R-030)

Defined as tokens in `theme.css`. Components use only the tokens, never raw colors.

Light mode is a beige background with navy text and brown accents; dark mode swaps them to a navy background with beige text and tan accents. Why: both modes use the same three colors, so the site feels the same in either one.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#F5EEE1` beige | `#0F1A2C` navy | Page background |
| `--surface` | `#FBF7F0` | `#16243B` | Cards, the theme button |
| `--text` | `#14233C` navy | `#F1E8DA` beige | Main text |
| `--muted` | `#4F5B6E` | `#B9B0A2` | Secondary text |
| `--accent` | `#7A4A26` brown | `#D9A877` tan | Links, buttons, labels |
| `--accent-text` | `#FBF7F0` | `#0F1A2C` | Text on accent backgrounds |
| `--border` | `#E2D6C2` | `#2A3A55` | Dividers and outlines |

Contrast against the background (WCAG AA requires 4.5:1 for body text):

| Pair | Light | Dark |
|---|---|---|
| Text on background | 13.6 | 14.4 |
| Muted text on background | 6.0 | 8.1 |
| Accent on background | 6.4 | 8.2 |
| Button text on accent | 6.9 | 8.2 |

Re-check contrast whenever a color changes.

## Light and dark mode (R-031)

- The theme is set with a `data-theme="light"` or `data-theme="dark"` attribute on `<html>`; `theme.css` swaps the tokens based on it.
- **First load:** a small script in `index.html` sets the attribute before the page draws, from the saved choice or the system setting. This prevents a flash of the wrong colors.
- **After that:** the `useTheme` hook in `src/theme.ts` owns the theme. It follows system changes until the visitor clicks the toggle, then saves their choice in `localStorage` under the key `theme`. Why: a visitor who picks a mode expects it to stick when they come back. If storage isn't available, the choice still applies for the current visit.
- **Fade:** colors fade only while switching. The toggle adds a `theme-switching` class to `<html>` for 300ms; nothing fades on first load. People who ask their system for reduced motion get no fade.

## Fonts

- Headings: `--font-heading`, a serif stack (Iowan Old Style, Palatino, Georgia). Why: serif headings give a warm, classic feel that suits the palette.
- Body: `--font-body`, the system sans-serif stack (Segoe UI on Windows, San Francisco on Apple devices).
- No web fonts are loaded. Why: fonts already on the visitor's device keep the site fast, and nothing is loaded from third parties.

## Layout (R-020)

- Content sits in `.container`: at most `46rem` wide, centered, with `1.25rem` side padding.
- Headings scale with the screen using `clamp()`. The intro's spacing shrinks below 480px.
- Buttons and the theme toggle are at least 44px tall for easy tapping.
- Case study diagrams can be wider than the text column (up to `72rem`), centered on it. They never shrink below 75% of their natural size, so labels stay readable; on narrow screens they scroll sideways inside their box.

## Diagrams

Diagrams are drawn by Mermaid using the `base` theme, with colors set in `src/diagram-theme.ts`. Those colors copy the tokens in `theme.css` because Mermaid needs actual color values, not CSS variables, so **update both places when a color changes**.

- **Case study pages** draw their diagrams in the browser and redraw them when the theme switches.
- **Featured work cards** use diagrams drawn at build time in both a light and a dark version; CSS shows the one matching `data-theme`. Each card’s diagram area is a fixed height, and the diagram scales to fit it.

## Accessibility (R-021)

- Every interactive element shows a 3px outline in the accent color when focused with a keyboard (`:focus-visible`).
- A "Skip to content" link appears when tabbing into the page and jumps past the header to `<main>`.
- The theme toggle has a text label ("Switch to dark mode") for screen readers; its icons are hidden from them.

## Tab icon (R-032)

- `public/favicon.svg`: "NM" in a circle, in the heading font. The circle echoes the round intro photo. It follows the browser's own light or dark setting (not the site's toggle): navy with beige letters on light, tan with navy letters on dark, since navy would disappear on a dark tab bar.
- The letters are SVG text, so they use the visitor's installed fonts: Palatino or Iowan Old Style on Windows and Apple devices, another serif elsewhere.
- `public/favicon-32.png`: the light version as a PNG, for browsers without SVG icons.
- `public/apple-touch-icon.png`: 180×180 full navy square for phone home screens; the phone rounds the corners itself. Both PNGs were rendered from the SVG; regenerate them if it changes.
