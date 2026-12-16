import { Link } from 'react-router';
import { profile } from '../content/profile';
import './Intro.css';

// The intro section (R-010): name, title, summary and links.
export default function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-name">
      <div className="container">
        <p className="intro__title">{profile.title}</p>
        <h1 id="intro-name" className="intro__name">
          {profile.name}
        </h1>
        <p className="intro__summary">{profile.summary}</p>
        <ul className="intro__links">
          <li>
            <Link className="button button--primary" to="/resume">
              Resume
            </Link>
          </li>
          <li>
            <a className="button button--secondary" href={profile.links.linkedIn} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="button button--secondary" href={profile.links.gitHub} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
