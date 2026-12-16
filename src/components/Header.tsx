import { Link } from 'react-router';
import type { Theme } from '../theme';
import { profile } from '../content/profile';
import ThemeToggle from './ThemeToggle';
import './Header.css';

type Props = {
  theme: Theme;
  onToggleTheme: () => void;
};

// Top bar: the site name and the light/dark switch. Navigation links get added
// here as more sections are built.
export default function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="site-header__name" to="/">
          {profile.name}
        </Link>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
