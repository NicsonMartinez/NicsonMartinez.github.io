import { useEffect } from 'react';
import CaseStudies from '../components/CaseStudies';
import Intro from '../components/Intro';
import { profile } from '../content/profile';

// The home page. More sections (R-012 to R-015) get added below the case studies.
export default function HomePage() {
  useEffect(() => {
    document.title = `${profile.name} · ${profile.title}`;
  }, []);

  return (
    <>
      <Intro />
      <CaseStudies />
    </>
  );
}
