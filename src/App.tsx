import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import Footer from './components/Footer';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ResumePage from './pages/ResumePage';
import { useTheme } from './theme';

// Loaded only when a case study is opened, so the home page stays small.
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));

// Page addresses. Each one also needs an entry in `pageRoutes` in vite.config.ts,
// so GitHub Pages has a file to serve when the address is opened directly.
export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/case-studies/:slug" element={<CaseStudyPage theme={theme} />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

// Start each new page at the top, like a normal link would. A link to a section
// (such as "All featured work", which goes to /#featured-work) scrolls to it instead.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
