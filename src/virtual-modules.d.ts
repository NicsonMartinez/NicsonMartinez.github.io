// Made at build time by the card-diagrams plugin in vite.config.ts:
// an SVG per card diagram, keyed like src/content/card-diagrams.ts.
declare module 'virtual:card-diagrams' {
  const images: Record<string, { light: string; dark: string }>;
  export default images;
}
