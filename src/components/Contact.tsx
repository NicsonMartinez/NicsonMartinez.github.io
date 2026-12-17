import { profile } from '../content/profile';
import './Contact.css';

// The Get in touch section at the bottom of the home page (R-015): a short line, then the
// email and LinkedIn addresses as plain text links (no GitHub: it isn't a place to be contacted).
const email = profile.links.email.replace('mailto:', '');
const linkedIn = profile.links.linkedIn.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="section-heading">
          Get in touch
        </h2>
        <p className="contact__line">{profile.contactLine}</p>
        <dl className="contact__links">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={profile.links.email}>{email}</a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={profile.links.linkedIn} target="_blank" rel="noreferrer">
                {linkedIn}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
