import { useEffect, useId, useRef, useState } from 'react';
import { diagramConfig } from '../diagram-theme';
import type { Theme } from '../theme';

type Props = {
  code: string;
  theme: Theme;
  // The diagram's name for screen readers: its caption (R-021).
  label?: string;
};

const escapeAttribute = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Draws a Mermaid diagram from its text, in the site's colors (R-016). Mermaid is
// loaded only when a diagram is on the page, so the home page stays small.
// Redraws when the theme changes so the diagram matches light or dark mode.
export default function MermaidDiagram({ code, theme, label = 'Diagram' }: Props) {
  const id = `diagram-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [width, setWidth] = useState(0);
  const [failed, setFailed] = useState(false);
  // Focusable only while it's wider than its box, so keyboard users can scroll it (R-021).
  const figureRef = useRef<HTMLElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({ startOnLoad: false });
        const result = await mermaid.render(id, code, { config: diagramConfig(theme) });
        if (!cancelled) {
          // Name the drawing itself; its text labels stay readable inside it.
          setSvg(result.svg.replace('<svg ', `<svg aria-label="${escapeAttribute(label)}" `));
          setWidth(result.width);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, theme, id, label]);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || !svg) return;
    const check = () => setScrollable(figure.scrollWidth > figure.clientWidth + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(figure);
    return () => observer.disconnect();
  }, [svg]);

  if (failed) {
    // Fall back to the diagram's text so the content is never lost.
    return (
      <pre className="diagram diagram--fallback">
        <code>{code}</code>
      </pre>
    );
  }

  return (
    <figure ref={figureRef} className="diagram" tabIndex={scrollable ? 0 : undefined}>
      {svg ? (
        // Never shrink below 75% of the natural size, so labels stay readable;
        // narrower screens scroll sideways instead.
        <div className="diagram__svg" style={{ minWidth: width ? Math.round(width * 0.75) : undefined }} dangerouslySetInnerHTML={{ __html: svg }} />
      ) : <div className="diagram__loading">Loading diagram…</div>}
    </figure>
  );
}
