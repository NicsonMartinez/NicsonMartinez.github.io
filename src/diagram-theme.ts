// Mermaid settings shared by the case study pages (drawn in the browser) and the
// card diagrams (drawn at build time by vite.config.ts). No imports, so both can
// use it. Mermaid needs real color values, not CSS variables, so these copy the
// tokens in src/styles/theme.css: update both when a color changes.
export type DiagramTheme = 'light' | 'dark';

export function diagramConfig(theme: DiagramTheme) {
  const dark = theme === 'dark';
  return {
    theme: 'base' as const,
    securityLevel: 'strict' as const,
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    themeVariables: {
      background: dark ? '#16243b' : '#fbf7f0',
      primaryColor: dark ? '#0f1a2c' : '#f5eee1',
      primaryTextColor: dark ? '#f1e8da' : '#14233c',
      primaryBorderColor: dark ? '#d9a877' : '#7a4a26',
      lineColor: dark ? '#b9b0a2' : '#4f5b6e',
      secondaryColor: dark ? '#16243b' : '#fbf7f0',
      tertiaryColor: dark ? '#16243b' : '#fbf7f0',
      textColor: dark ? '#f1e8da' : '#14233c',
      edgeLabelBackground: dark ? '#16243b' : '#fbf7f0',
      fontSize: '15px',
    },
  };
}
