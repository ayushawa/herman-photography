import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, X, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { HERMAN_BRAND } from '../data/hermanContent';

export default function Header({ hasHero = false, isHome = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [portfolioSubOpen, setPortfolioSubOpen] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > (hasHero ? window.innerHeight * 0.65 : 20));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasHero]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const headerClasses = [
    'site-header',
    hasHero ? (scrolled ? 'is-stuck' : 'is-not-stuck') : 'is-solid',
  ].join(' ');

  return (
    <>
      <header className={headerClasses}>
        {/* Top Hero Overlay Header (shown at top of pages with full-bleed hero) */}
        {hasHero && (
          <div className="overlay-header">
            <div className="overlay-left">
              <Link className="overlay-cta-link" to="/contact">
                Check Availability &amp; Inquire
              </Link>
            </div>

            <Link
              className={`overlay-logo ${isHome ? 'is-hidden-home' : ''}`}
              to="/"
              aria-label={HERMAN_BRAND.name}
            >
              <img
                src={HERMAN_BRAND.logoLight}
                alt={HERMAN_BRAND.name}
                className="header-brand-img is-white"
              />
            </Link>

            <div className="overlay-right">
              <button
                type="button"
                className="menu-trigger"
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen(true)}
              >
                <span className="menu-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span>MENU</span>
              </button>
            </div>
          </div>
        )}

        {/* Mango-style Sticky / Solid Navigation Bar */}
        <div className="sticky-bar">
          <div className="sticky-left">
            <button
              type="button"
              className="menu-trigger"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <span className="menu-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>

            <Link to="/" className="sticky-logo" aria-label={HERMAN_BRAND.name}>
              <img
                src={HERMAN_BRAND.logoLight}
                alt={HERMAN_BRAND.name}
                className="header-brand-img is-dark"
              />
            </Link>

            <div className="phone-popover-wrap">
              <a
                href={HERMAN_BRAND.phoneHref}
                className="phone-icon-btn"
                aria-label={`Call ${HERMAN_BRAND.phoneDisplay}`}
              >
                <Phone size={15} strokeWidth={1.8} />
              </a>
              <span className="phone-tooltip">{HERMAN_BRAND.phoneDisplay}</span>
            </div>
          </div>

          <nav className="sticky-nav" aria-label="Main Navigation">
            <div className="sticky-nav-item">
              <NavLink to="/" end className="sticky-nav-link">
                Home
              </NavLink>
            </div>
            <div className="sticky-nav-item">
              <NavLink to="/about" className="sticky-nav-link">
                About
              </NavLink>
            </div>
            <div className="sticky-nav-item">
              <NavLink to="/portfolio" className="sticky-nav-link">
                Portfolio <ChevronDown size={13} />
              </NavLink>
              <div className="sticky-dropdown">
                <Link to="/portfolio">Portfolio Overview</Link>
                <Link to="/weddings-portfolio">Weddings</Link>
                <Link to="/engagement-portfolio">Engagement</Link>
                <Link to="/destination-weddings-portfolio">Destination Weddings</Link>
                <Link to="/wedding-gallery">Wedding Gallery</Link>
              </div>
            </div>
            <div className="sticky-nav-item">
              <NavLink to="/investments-top" className="sticky-nav-link">
                Investments
              </NavLink>
            </div>
            <div className="sticky-nav-item">
              <NavLink to="/kind-words-1" className="sticky-nav-link">
                Kind Words
              </NavLink>
            </div>
            <div className="sticky-nav-item">
              <NavLink to="/contact" className="sticky-nav-link">
                Contact
              </NavLink>
            </div>
            <div className="sticky-nav-item">
              <NavLink to="/search" className="sticky-nav-link" aria-label="Search">
                <Search size={14} />
              </NavLink>
            </div>
          </nav>

          <div className="sticky-right">
            <Link to="/contact" className="mango-glass-cta">
              <span className="live-dot" aria-hidden="true" />
              <span>Inquire &amp; Availability</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Height Dark Side Navigation Drawer (Mango Pattern) */}
      {drawerOpen && (
        <>
          <div
            className="drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="side-drawer" aria-label="Site Navigation Drawer">
            <div>
              <div className="drawer-top">
                <Link to="/" onClick={() => setDrawerOpen(false)}>
                  <img
                    src={HERMAN_BRAND.logoLight}
                    alt={HERMAN_BRAND.name}
                    style={{ height: '32px', width: 'auto' }}
                  />
                </Link>
                <button
                  type="button"
                  className="drawer-close"
                  aria-label="Close navigation drawer"
                  onClick={() => setDrawerOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="drawer-nav">
                <Link className="drawer-link" to="/">
                  <span>Home</span>
                </Link>
                <Link className="drawer-link" to="/about">
                  <span>About</span>
                </Link>

                <div>
                  <button
                    type="button"
                    className="drawer-link"
                    style={{ width: '100%', background: 'none', border: 0, cursor: 'pointer', textAlign: 'left' }}
                    onClick={() => setPortfolioSubOpen((v) => !v)}
                  >
                    <span>Portfolio</span>
                    <ChevronRight
                      size={16}
                      style={{
                        transform: portfolioSubOpen ? 'rotate(90deg)' : 'none',
                        transition: 'transform 0.2s',
                      }}
                    />
                  </button>
                  {portfolioSubOpen && (
                    <div className="drawer-subnav">
                      <Link className="drawer-sublink" to="/portfolio">
                        All Collections
                      </Link>
                      <Link className="drawer-sublink" to="/weddings-portfolio">
                        Weddings Portfolio
                      </Link>
                      <Link className="drawer-sublink" to="/engagement-portfolio">
                        Engagement Portfolio
                      </Link>
                      <Link className="drawer-sublink" to="/destination-weddings-portfolio">
                        Destination Weddings
                      </Link>
                      <Link className="drawer-sublink" to="/wedding-gallery">
                        Wedding Gallery
                      </Link>
                    </div>
                  )}
                </div>

                <Link className="drawer-link" to="/investments-top">
                  <span>Investments</span>
                </Link>
                <Link className="drawer-link" to="/kind-words-1">
                  <span>Kind Words</span>
                </Link>
                <Link className="drawer-link" to="/contact">
                  <span>Contact</span>
                </Link>
                <Link className="drawer-link" to="/search">
                  <span>Search</span>
                </Link>
              </nav>
            </div>

            <div className="drawer-foot">
              <p className="drawer-phone-label">Call or text directly</p>
              <a className="drawer-phone" href={HERMAN_BRAND.phoneHref}>
                {HERMAN_BRAND.phoneDisplay}
              </a>
              <a
                className="drawer-phone"
                href={HERMAN_BRAND.emailHref}
                style={{ fontSize: '14px', color: '#d9bd80', marginBottom: '20px' }}
              >
                {HERMAN_BRAND.email}
              </a>
              <Link className="btn btn-ghost-inv" style={{ width: '100%' }} to="/investments-top">
                View Investments &amp; Packages
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
