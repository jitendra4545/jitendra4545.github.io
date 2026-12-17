import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Icon, ResumeLink } from '../components/PortfolioUI';

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skill'],
  ['Projects', 'project'], ['Contact', 'contact'],
];

function Navbar({ theme, onToggleTheme }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const header = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    let frame = null;
    function update() {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        if (header.current) header.current.style.setProperty('--scroll-progress', String(progress));
        const currentRoute = location.pathname.slice(1);
        let active = navigation.some(([, id]) => id === currentRoute) ? currentRoute : 'home';
        const offset = (header.current?.offsetHeight || 76) + 40;
        navigation.forEach(([, id]) => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= offset) active = id;
        });
        if (max > 0 && window.scrollY >= max - 4 && document.getElementById('contact')) active = 'contact';
        setActiveSection(active);
      });
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function sectionHref(id) {
    // GitHub Pages is hosted at the root of this user site. On the landing page
    // use native fragment navigation; on the existing routes return to the root.
    return location.pathname === '/' ? `#${id}` : `/#${id}`;
  }
  function closeMenu() { setMenuOpen(false); }

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <a className="brand" href={sectionHref('home')} onClick={closeMenu} aria-label="Jitendra Kumar Ghadei - home">
          <span className="brand-mark">JG<span>.</span></span>
          <span className="brand-text">Jitendra <small>Kumar Ghadei</small></span>
        </a>
        <nav id="site-nav" aria-label="Main navigation" className={menuOpen ? 'nav open' : 'nav'}>
          {navigation.map(([label, id]) => (
            <a key={id} href={sectionHref(id)} onClick={closeMenu} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
          ))}
          <ResumeLink className="button nav-resume" onClick={closeMenu} />
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} onClick={onToggleTheme}>
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
          </button>
          <button className="icon-button menu-button" type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(value => !value)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
