import { Link } from 'react-router';
import diagrams from 'virtual:card-diagrams';
import { caseStudies, upcomingCaseStudy } from '../content/caseStudies';
import './CaseStudies.css';

// The Featured work section on the home page (R-011, R-011a, R-011b, R-011c): a card per
// case study, newest first, then the "coming soon" card (D-011, D-019).
export default function CaseStudies() {
  return (
    <section id="featured-work" className="case-studies" aria-labelledby="featured-work-heading">
      <div className="container">
        <h2 id="featured-work-heading" className="section-heading">
          Featured work
        </h2>
        <ul className="case-studies__list">
          {caseStudies.map((study) => (
            <li key={study.slug} className="case-card">
              <CardDiagram name={study.slug} />
              <div className="case-card__content">
                <div className="case-card__tags">
                  <span className="case-card__tag">{study.tag}</span>
                </div>
                <h3 className="case-card__title">
                  <Link to={`/case-studies/${study.slug}`}>{study.title}</Link>
                </h3>
                <dl className="case-card__summary">
                  <div>
                    <dt>Problem</dt>
                    <dd>{study.problem}</dd>
                  </div>
                  <div>
                    <dt>What I did</dt>
                    <dd>{study.whatIDid}</dd>
                  </div>
                </dl>
                <p className="case-card__result">{study.result}</p>
                <p className="case-card__more" aria-hidden="true">
                  Read more →
                </p>
              </div>
            </li>
          ))}
          <li className="case-card case-card--upcoming">
            <CardDiagram name={upcomingCaseStudy.key} />
            <div className="case-card__content">
              <div className="case-card__tags">
                <span className="case-card__tag">{upcomingCaseStudy.tag}</span>
                <span className="case-card__badge">Coming soon</span>
              </div>
              <h3 className="case-card__title">{upcomingCaseStudy.title}</h3>
              <p className="case-card__description">{upcomingCaseStudy.description}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

// The card's diagram, drawn at build time in both themes. CSS shows the one that
// matches the current theme. It's decorative here: the page explains it in words.
function CardDiagram({ name }: { name: string }) {
  const images = diagrams[name];
  if (!images) return null;
  return (
    <div className="case-card__diagram" aria-hidden="true">
      <div className="case-card__diagram-light" dangerouslySetInnerHTML={{ __html: images.light }} />
      <div className="case-card__diagram-dark" dangerouslySetInnerHTML={{ __html: images.dark }} />
    </div>
  );
}
