import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../data/portfolioData';

/**
 * Top Navigation Bar Component with SPA React Router integration
 * @param {Object} props
 * @param {string} props.activeSection - Currently active section ID for scroll spy
 * @param {Function} props.onOpenMobileMenu - Callback to open mobile drawer
 */
export default function Navbar({ activeSection = 'hero', onOpenMobileMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const isUsersPage = location.pathname === '/users';

  const handleSectionClick = (e, sectionId) => {
    if (!isHomePage) {
      e.preventDefault();
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <header className="site-header">
      <div className="container nav-container">
        {/* Brand Logo & Name */}
        <Link
          className="brand-logo"
          to="/"
          onClick={(e) => handleSectionClick(e, 'hero')}
        >
          <span className="brand-name">ლაშა მძინარიშვილი</span>
          <span className="brand-badge">
            <span className="badge-dot"></span>
            სტუდენტი
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="ძირითადი ნავიგაცია">
          {NAV_LINKS.map((link) => {
            if (link.isRoute) {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.id}
                  to={link.path}
                  className={`nav-link ${isActive ? 'active' : ''}`.trim()}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="nav-tag-badge">{link.badge}</span>
                  )}
                </Link>
              );
            }

            // Homepage section link
            const isActive = isHomePage && activeSection === link.id;
            return (
              <a
                key={link.id}
                className={`nav-link ${isActive ? 'active' : ''}`.trim()}
                href={`#${link.id}`}
                onClick={(e) => handleSectionClick(e, link.id)}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Header Action */}
        <div className="header-actions">
          {isUsersPage ? (
            <Link className="btn btn-secondary" to="/">
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                arrow_back
              </span>
              <span>მთავარზე დაბრუნება</span>
            </Link>
          ) : (
            <a
              className="btn btn-primary"
              href="#contact"
              onClick={(e) => handleSectionClick(e, 'contact')}
            >
              <span>კონტაქტი</span>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                mail
              </span>
            </a>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="hamburger-btn"
          id="mobile-menu-open-btn"
          aria-label="მენიუს გახსნა"
          onClick={onOpenMobileMenu}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
}
