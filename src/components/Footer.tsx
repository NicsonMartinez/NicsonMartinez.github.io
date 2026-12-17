import { Link, useLocation } from 'react-router';
import { profile } from '../content/profile';
import './Footer.css';

const caseStudyPath = '/case-studies/spec-driven-development';

// The line at the bottom of every page (R-022). It links to the case study that
// explains how the site was built; on that page, it links to the repo instead.
export default function Footer() {
  const { pathname } = useLocation();
  const onCaseStudy = pathname.replace(/\/$/, '') === caseStudyPath;

  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          {profile.footerLine}{' '}
          {onCaseStudy ? (
            <a href={profile.links.siteRepo} target="_blank" rel="noreferrer">
              See the spec and code on GitHub <span aria-hidden="true">→</span>
            </a>
          ) : (
            <Link to={caseStudyPath}>
              Here's how <span aria-hidden="true">→</span>
            </Link>
          )}
        </p>
      </div>
    </footer>
  );
}
