import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import GalleryCard from '../components/GalleryCard';
import CtaBand from '../components/CtaBand';
import { fetchPortfolioProjects } from '../services/api';

const PORTFOLIO_CATEGORIES = [
  {
    title: 'ENGAGEMENT',
    subtitle: 'Toronto & International Pre-Wedding Sessions',
    to: '/engagement-portfolio',
    image: '/assets/images/portfolio/02-Adventerous-Couples.jpg',
  },
  {
    title: 'WEDDINGS',
    subtitle: 'Toronto & GTA Celebrations',
    to: '/weddings-portfolio',
    image: '/assets/images/portfolio/03-Elopements.jpg',
  },
  {
    title: 'DESTINATION WEDDINGS',
    subtitle: 'Aruba, Mexico, Punta Cana, Los Angeles & Worldwide',
    to: '/destination-weddings-portfolio',
    image: '/assets/images/portfolio/04-Intimate-Weddings.jpg',
  },
];

export default function PortfolioOverviewPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchPortfolioProjects()
      .then((res) => setProjects(res || []))
      .catch(() => {});
  }, []);

  return (
    <Layout hasHero>
      <Helmet>
        <title>Portfolio — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Explore Herman Photography's portfolio across Engagement, Weddings, and Destination Weddings."
        />
      </Helmet>

      <section className="inner-banner">
        <img
          src="/assets/images/portfolio/01-Color-Half-Back.jpg"
          alt="Herman Photography Portfolio"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            Explore The Work
          </p>
          <h1 className="inner-banner-title">PORTFOLIO</h1>
          <p className="inner-banner-sub">
            Engagement · Weddings · Destination Weddings
          </p>
        </div>
      </section>

      {/* Mango-inspired 3-Column Category Showcase */}
      <section className="sec">
        <div className="wrap">
          <div className="gal-head">
            <p className="gal-loc">
              <span>Categories</span>
            </p>
            <h2 className="gal-h2">
              <em>Curated</em> Collections
            </h2>
            <span className="gal-rule" aria-hidden="true" />
          </div>

          <div className="gal-grid">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <Link key={cat.title} className="g-card" to={cat.to}>
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="g-pub">
                  <span className="g-pub-k">Collection</span>
                  <span className="g-pub-n">Explore</span>
                </div>
                <div className="g-meta">
                  <h3 className="g-name">{cat.title}</h3>
                  <p className="g-loc">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Couple Stories Grid */}
      <section className="sec soft">
        <div className="wrap">
          <div className="row-head">
            <div>
              <p className="kicker">Real Celebrations</p>
              <h2 className="h2" style={{ marginTop: '10px' }}>
                Individual Wedding &amp; Couple Stories
              </h2>
            </div>
            <Link className="text-link" to="/wedding-gallery">
              Full Wedding Gallery
            </Link>
          </div>

          <div className="gal-grid">
            {projects.map((proj) => (
              <GalleryCard key={proj.slug} project={proj} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
