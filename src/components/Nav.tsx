import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useScrolled } from '../hooks/useScrolled';

export default function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={['site-nav', scrolled ? 'scrolled' : ''].join(' ')}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#13897E"/>
            <text x="16" y="22" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="14" fill="white">N+</text>
          </svg>
          <span>NearCare</span>
        </Link>

        <nav className={['nav-links', open ? 'open' : ''].join(' ')}>
          <a href="/#features" onClick={() => setOpen(false)}>Features</a>
          <NavLink to="/doctors/" onClick={() => setOpen(false)}>Doctors</NavLink>
          <NavLink to="/patients/" onClick={() => setOpen(false)}>Patients</NavLink>
          <NavLink to="/security/" onClick={() => setOpen(false)}>Security</NavLink>
          <div className="nav-ctas">
            <a href="https://client.nearcare.ai/" className="btn-ghost" target="_blank" rel="noreferrer">Sign in</a>
            <Link to="/contact/" className="btn-primary" onClick={() => setOpen(false)}>Book a demo</Link>
          </div>
        </nav>

        <div className="nav-desktop-ctas">
          <a href="https://client.nearcare.ai/" className="btn-ghost" target="_blank" rel="noreferrer">Sign in</a>
          <Link to="/contact/" className="btn-primary">Book a demo</Link>
        </div>

        <button
          className={['hamburger', open ? 'open' : ''].join(' ')}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span/><span/><span/>
        </button>
      </div>
      {open && <div className="nav-overlay" onClick={() => setOpen(false)} />}
    </header>
  );
}
