import { useEffect } from 'react';
import CaseStudies from '../components/CaseStudies';
import Contact from '../components/Contact';
import Intro from '../components/Intro';
import { profile } from '../content/profile';

// The home page: intro, Featured work, then Get in touch (D-022, D-023).
export default function HomePage() {
  useEffect(() => {
    document.title = `${profile.name} · ${profile.title}`;
  }, []);

  return (
    <>
      <Intro />
      <CaseStudies />
      <Contact />
    </>
  );
}
