import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../data/portfolioData';

/**
 * Mobile Navigation Drawer & Backdrop Overlay Component with React Router support
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the drawer is visible
 * @param {Function} props.onClose - Callback to close drawer
 * @param {string} props.activeSection - Currently active section ID
 */
export default function MobileDrawer({ isOpen, onClose, activeSection = 'hero' }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  // Prevent background scrolling when drawer is open and handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSectionClick = (e, sectionId) => {
    onClose();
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
    <>
      {/* Backdrop overlay */}
      <div
        className={`mobile-overlay ${isOpen ? 'is-open' : ''}`.trim()}
        id="mobile-menu-backdrop"
        onClick={onClose}
      />

      {/* Slide-out Drawer */}
      <aside
        className={`mobile-drawer ${isOpen ? 'is-open' : ''}`.trim()}
        id="mobile-menu-drawer"
        aria-label="მობილური მენიუ"
      >
        <div>
          {/* Drawer Header */}
          <div className="drawer-header">
            <div>
              <h2 className="drawer-title">ლაშა მძინარიშვილი</h2>
              <p className="drawer-subtitle">მოსწავლე &amp; დამწყები დეველოპერი</p>
            </div>
            <button
              className="drawer-close-btn"
              id="mobile-menu-close-btn"
              aria-label="მენიუს დახურვა"
              onClick={onClose}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                close
              </span>
            </button>
          </div>

          {/* Drawer Links */}
          <nav className="drawer-nav">
            {NAV_LINKS.map((link) => {
              if (link.isRoute) {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.id}
                    to={link.path}
                    className={`drawer-link mobile-nav-link ${isActive ? 'active' : ''}`.trim()}
                    onClick={onClose}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="nav-tag-badge" style={{ marginLeft: 'auto' }}>
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              }

              // Homepage Section link
              const isActive = isHomePage && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  className={`drawer-link mobile-nav-link ${isActive ? 'active' : ''}`.trim()}
                  href={`#${link.id}`}
                  onClick={(e) => handleSectionClick(e, link.id)}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer */}
        <div className="drawer-footer">
          <a
            className="btn btn-primary btn-block mobile-nav-link"
            href="#contact"
            onClick={(e) => handleSectionClick(e, 'contact')}
          >
            <span>დამიკავშირდით</span>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              arrow_forward
            </span>
          </a>
          <div className="drawer-badges">
            <span>სკოლა „ერუდიტი“</span>
            <span>კომაროვი STEM</span>
          </div>
        </div>
      </aside>
    </>
  );
}
