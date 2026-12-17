import { useEffect } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link, useParams } from 'react-router';
import MermaidDiagram from '../components/MermaidDiagram';
import { findCaseStudy } from '../content/caseStudies';
import { profile } from '../content/profile';
import type { Theme } from '../theme';
import HomePage from './HomePage';
import './CaseStudyPage.css';

type Props = {
  theme: Theme;
};

// Each diagram in the write-ups is followed by a one-line caption ("> *Data flow: …*").
// Screen readers use that caption as the diagram's name (R-021).
function diagramCaptions(markdown: string) {
  const captions = new Map<string, string>();
  const pattern = /```mermaid\n([\s\S]*?)\n```\s*\n>\s*(.+)/g;
  for (const match of markdown.replace(/\r\n/g, '\n').matchAll(pattern)) {
    captions.set(match[1], match[2].replace(/\*/g, '').trim());
  }
  return captions;
}

// A full case study page (R-016): the write-up from Markdown, with its
// Mermaid diagrams drawn in the site's colors.
export default function CaseStudyPage({ theme }: Props) {
  const { slug } = useParams();
  const study = findCaseStudy(slug);

  useEffect(() => {
    if (study) document.title = `${study.title} · ${profile.name}`;
  }, [study]);

  if (!study) return <HomePage />;
  const captions = diagramCaptions(study.markdown);

  return (
    <article className="case-study container" aria-labelledby="case-study-title">
      <Link className="case-study__back" to="/#featured-work">
        ← All featured work
      </Link>
      <p className="case-study__eyebrow">Featured work</p>
      <h1 id="case-study-title" className="case-study__title">
        {study.title}
      </h1>
      <div className="case-study__body">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            // ```mermaid code blocks become diagrams; any other code renders as code.
            code({ className, children }) {
              const text = String(children).replace(/\n$/, '');
              if (className === 'language-mermaid')
                return <MermaidDiagram code={text} theme={theme} label={captions.get(text.replace(/\r/g, ''))} />;
              return <code className={className}>{children}</code>;
            },
            pre({ children }) {
              return <>{children}</>;
            },
            a({ href, children }) {
              const external = href?.startsWith('http');
              return (
                <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  {children}
                </a>
              );
            },
          }}
        >
          {study.markdown}
        </Markdown>
      </div>
    </article>
  );
}
