import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#13897E"/>
              <text x="16" y="22" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="14" fill="white">N+</text>
            </svg>
            <span>NearCare</span>
          </Link>
          <p className="footer-tagline">Cloud-based clinic management built for small and independent clinics across India.</p>
          <div className="footer-socials">
            <a href="https://twitter.com/nearcare" target="_blank" rel="noreferrer" aria-label="Twitter/X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://linkedin.com/company/nearcare" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Product</h4>
          <Link to="/doctors/">Dashboard</Link>
          <Link to="/patients/">Patient App</Link>
          <Link to="/security/">Security</Link>
          <Link to="/contact/">Book a Demo</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/privacy/">Privacy Policy</Link>
          <Link to="/contact/">Contact</Link>
          <a href="https://client.nearcare.ai/" target="_blank" rel="noreferrer">Sign in</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 NearCare. All rights reserved.</p>
      </div>
    </footer>
  );
}
