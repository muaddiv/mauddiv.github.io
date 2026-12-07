import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { SOCIAL_LINKS, linkProps } from './socialLinks';


function getTheme() {
  return document.documentElement.getAttribute('data-theme') ?? 'dark';
}

export default function Navbar() {
  const [theme, setTheme] = useState<string>('dark');

  useEffect(() => {
    setTheme(getTheme());
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setTheme(next);
  }

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 200 }} className="glass-nav">
      <nav aria-label="Contact and profiles">
        <a href="#" className="nav-logo" aria-label="Khitab Anand — back to top">
          Khitab Anand
        </a>

        <div className="nav-right">
          <ul className="nav-links" role="list">
            {SOCIAL_LINKS.map(({ href, label }) => (
              <li key={label}>
                <a href={href} {...linkProps(href)}>{label}</a>
              </li>
            ))}
          </ul>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} aria-hidden /> : <Moon size={16} strokeWidth={1.5} aria-hidden />}
          </button>
        </div>
      </nav>
    </header>
  );
}
