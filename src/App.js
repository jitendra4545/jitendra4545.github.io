import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './AllRouter/Navbar';
import MainRoutes from './AllRouter/MainRoutes';
import './App.css';

function initialTheme() {
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) { /* The site also works when storage is blocked. */ }
  return 'light';
}

function App() {
  const [theme, setTheme] = useState(initialTheme);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem('portfolio-theme', theme); } catch (_) { /* Storage is optional. */ }
  }, [theme]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target?.scrollIntoView) target.scrollIntoView({ behavior: 'auto' });
    } else if (pathname !== '/') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return undefined;
    // Content is visible without JavaScript animations or observer support.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section-heading, .about-text, .architecture-panel, .experience-card, .skill-card, .soft-skills, .project-card, .education-card, .contact-panel').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={() => setTheme(value => value === 'light' ? 'dark' : 'light')} />
      <main id="main-content"><MainRoutes /></main>
      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Jitendra Kumar Ghadei</span>
        <a href={pathname === '/' ? '#home' : '/#home'}>Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}

export default App;
