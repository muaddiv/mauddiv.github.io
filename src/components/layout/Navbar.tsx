import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#exp-section',  label: 'Work'     },
  { href: '#proj-section', label: 'Projects' },
  { href: '#edu-section',  label: 'Education'},
];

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
      <nav aria-label="Main navigation">
        <a href="#" className="nav-logo" aria-label="Khitab Anand — back to top">
          Khitab Anand
        </a>

        <div className="nav-right">
          <ul className="nav-links" role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>
    </header>
  );
}
