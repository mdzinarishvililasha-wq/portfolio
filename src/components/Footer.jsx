import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/portfolioData';

/**
 * Site Footer Component with React Router support
 */
export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-copyright">
          <p>© 2025–2026 ლაშა მძინარიშვილი. შექმნილია ენთუზიაზმითა და აკადემიური სიზუსტით.</p>
          <p className="footer-sub">სკოლა „ერუდიტი“ • კომაროვი STEM • React &amp; Router • Tbilisi, Georgia</p>
        </div>

        <nav className="footer-nav" aria-label="ფუტერის ბმულები">
          {NAV_LINKS.map((link, idx) => {
            if (link.isRoute) {
              return (
                <Link
                  key={link.id}
                  to={link.path}
                  className="footer-link"
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <a
                key={link.id}
                className={`footer-link ${idx === 0 ? 'footer-link-primary' : ''}`.trim()}
                href={isHomePage ? `#${link.id}` : `/#${link.id}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
