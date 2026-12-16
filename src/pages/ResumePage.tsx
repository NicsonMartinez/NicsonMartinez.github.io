import { useEffect } from 'react';
import { profile } from '../content/profile';
import { resume } from '../content/resume';
import './ResumePage.css';

// The resume page (R-018) with the PDF download (R-019).
export default function ResumePage() {
  useEffect(() => {
    document.title = `Resume · ${profile.name}`;
  }, []);

  const pdfUrl = `${import.meta.env.BASE_URL}${resume.pdfFileName}`;

  return (
    <article className="resume container" aria-labelledby="resume-heading">
      <header className="resume__header">
        <div>
          <p className="resume__eyebrow">Resume</p>
          <h1 id="resume-heading">{profile.name}</h1>
          <p className="resume__contact">
            {resume.location} · <a href={`mailto:${resume.email}`}>{resume.email}</a> ·{' '}
            <a href={profile.links.linkedIn} target="_blank" rel="noreferrer">
              LinkedIn
            </a>{' '}
            ·{' '}
            <a href={profile.links.gitHub} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>
        <a className="button button--primary" href={pdfUrl} download={resume.pdfFileName}>
          Download PDF
        </a>
      </header>

      <section className="resume__section" aria-labelledby="resume-summary">
        <h2 id="resume-summary">Summary</h2>
        <p>{resume.summary}</p>
      </section>

      <section className="resume__section" aria-labelledby="resume-skills">
        <h2 id="resume-skills">Core skills</h2>
        <ul className="resume__skills">
          {resume.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="resume__section" aria-labelledby="resume-experience">
        <h2 id="resume-experience">Experience</h2>
        {resume.experience.map((role) => (
          <div className="resume__role" key={role.title}>
            <div className="resume__role-heading">
              <h3>{role.title}</h3>
              <p className="resume__dates">{role.dates}</p>
            </div>
            <p className="resume__org">
              {role.organization} · {role.location}
            </p>
            <ul className="resume__bullets">
              {role.bullets.map((bullet) => (
                <li key={bullet.text}>
                  {bullet.text}
                  {'links' in bullet && bullet.links && (
                    <span className="resume__bullet-links">
                      {bullet.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="resume__section" aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <ul className="resume__education">
          {resume.education.map((item) => (
            <li key={item.degree}>
              <span>
                <strong>{item.degree}</strong>, {item.school}
              </span>
              <span className="resume__dates">{item.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
