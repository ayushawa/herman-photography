import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import CtaBand from '../components/CtaBand';
import InstagramAndStoriesBand from '../components/InstagramAndStoriesBand';
import {
  HERMAN_INVESTMENTS_INTRO,
  FALLBACK_PACKAGES,
} from '../data/hermanContent';
import { fetchInvestmentPackages, fetchPortfolioProjects } from '../services/api';

export default function InvestmentsPage() {
  const [packages, setPackages] = useState(FALLBACK_PACKAGES);
  const [stories, setStories] = useState([]);

  useEffect(() => {
    fetchInvestmentPackages()
      .then((res) => {
        if (res && res.length > 0) setPackages(res);
      })
      .catch(() => {});
    fetchPortfolioProjects({ featured: 'true' })
      .then((res) => setStories(res || []))
      .catch(() => {});
  }, []);

  return (
    <Layout hasHero>
      <Helmet>
        <title>Investments — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Herman Photography wedding and engagement packages: Toronto Wedding Photography starting at CAD 3,999, Destination Wedding Photography starting at CAD 4,999, and Pre-Wedding sessions."
        />
      </Helmet>

      {/* Mango-style Full-Width Editorial Header Banner */}
      <section className="inner-banner">
        <img
          src="/assets/images/investments/01-Photo-Half-Back.jpg"
          alt="Herman Photography Wedding Investments"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            info + investment
          </p>
          <h1 className="inner-banner-title">INVESTMENT</h1>
          <p className="inner-banner-sub">
            Complimentary consultations, location scouting &amp; heirloom digital galleries
          </p>
        </div>
      </section>

      {/* Original Herman Investments Philosophy Intro */}
      <section className="sec soft">
        <div className="wrap" style={{ maxWidth: '940px', textAlign: 'center' }}>
          <p className="kicker" style={{ marginBottom: '16px' }}>
            Included With Every Wedding Collection
          </p>
          <p style={{ fontSize: '23px', lineHeight: 1.65 }}>{HERMAN_INVESTMENTS_INTRO}</p>
        </div>
      </section>

      {/* Alternating Mango Split Package Presentations */}
      <section className="sec">
        <div className="wrap">
          {packages.map((pkg, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div key={pkg.slug} className="pkg-split">
                {!isReversed && (
                  <img
                    className="pkg-img"
                    src={pkg.coverImage}
                    alt={pkg.title}
                    loading="lazy"
                  />
                )}

                <div className="stack">
                  <p className="kicker">Collection 0{idx + 1}</p>
                  <h2 className="h2">{pkg.title}</h2>
                  <div className="pkg-price">{pkg.priceLabel}</div>
                  {pkg.description && (
                    <div className="body">
                      <p>{pkg.description}</p>
                    </div>
                  )}

                  <ul className="pkg-features">
                    {pkg.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <div className="btn-row" style={{ marginTop: '8px' }}>
                    <Link
                      className="btn btn-dark"
                      to={`/contact?package=${encodeURIComponent(pkg.title)}`}
                    >
                      <span className="live-dot" aria-hidden="true" />
                      Inquire About This Package
                    </Link>
                    <Link className="btn btn-ghost" to={pkg.ctaLink}>
                      {pkg.ctaLabel}
                    </Link>
                  </div>
                </div>

                {isReversed && (
                  <img
                    className="pkg-img"
                    src={pkg.coverImage}
                    alt={pkg.title}
                    loading="lazy"
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand
        kicker="LET’S DO THIS"
        heading="Ready to reserve your wedding date?"
        primaryLabel="Contact Me"
        primaryTo="/contact"
        secondaryLabel="View Testimonials"
        secondaryTo="/kind-words-1"
        bgImage="/assets/images/investments/06-Lets-Do-This.jpg"
      />

      <InstagramAndStoriesBand stories={stories} />
    </Layout>
  );
}
