import { profile } from '../content/profile';
import './Contact.css';

// The Get in touch section at the bottom of the home page (R-015): a short line and
// Email and LinkedIn buttons (no GitHub: it isn't a place to be contacted). The email button opens the visitor's mail app.
export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="section-heading">
          Get in touch
        </h2>
        <p className="contact__line">{profile.contactLine}</p>
        <ul className="contact__links">
          <li>
            <a className="button button--primary" href={profile.links.email}>
              Email
            </a>
          </li>
          <li>
            <a className="button button--secondary" href={profile.links.linkedIn} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
