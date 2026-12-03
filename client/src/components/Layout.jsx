import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children, hasHero = false, isHome = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="mg">
      <Header hasHero={hasHero} isHome={isHome} />
      <main className={!hasHero ? 'solid-page-top' : undefined}>{children}</main>
      <Footer />
      <div className="mcta">
        <Link className="btn btn-gold" to="/contact">
          <span className="live-dot" aria-hidden="true" />
          Check Availability &amp; Pricing
        </Link>
      </div>
    </div>
  );
}
