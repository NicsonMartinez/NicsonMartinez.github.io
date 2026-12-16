import { useEffect } from 'react';
import Intro from '../components/Intro';
import { profile } from '../content/profile';

// The home page. More sections (R-011 to R-015) get added below the intro.
export default function HomePage() {
  useEffect(() => {
    document.title = `${profile.name} · ${profile.title}`;
  }, []);

  return <Intro />;
}
