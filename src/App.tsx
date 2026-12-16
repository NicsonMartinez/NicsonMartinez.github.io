import Header from './components/Header';
import Intro from './components/Intro';
import { useTheme } from './theme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Intro />
      </main>
    </>
  );
}
