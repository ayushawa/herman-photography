import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import GalleryCard from '../components/GalleryCard';
import { fetchPortfolioProjects, fetchInvestmentPackages } from '../services/api';
import { FALLBACK_PACKAGES } from '../data/hermanContent';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [projects, setProjects] = useState([]);
  const [packages, setPackages] = useState(FALLBACK_PACKAGES);

  useEffect(() => {
    fetchPortfolioProjects()
      .then((res) => setProjects(res || []))
      .catch(() => {});
    fetchInvestmentPackages()
      .then((res) => {
        if (res && res.length) setPackages(res);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const qLower = query.trim().toLowerCase();
  const filteredProjects = qLower
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(qLower) ||
          p.coupleNames.toLowerCase().includes(qLower) ||
          p.location.toLowerCase().includes(qLower) ||
          p.category.toLowerCase().includes(qLower) ||
          p.description.toLowerCase().includes(qLower)
      )
    : projects;

  const filteredPackages = qLower
    ? packages.filter(
        (pkg) =>
          pkg.title.toLowerCase().includes(qLower) ||
          pkg.description.toLowerCase().includes(qLower) ||
          pkg.features.some((f) => f.toLowerCase().includes(qLower))
      )
    : [];

  return (
    <Layout>
      <Helmet>
        <title>Search — Herman Photography | Toronto Wedding Photographer</title>
      </Helmet>

      <section className="sec soft" style={{ paddingTop: '72px', paddingBottom: '56px' }}>
        <div className="wrap" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <p className="kicker">Search Herman Photography</p>
          <h1 className="gal-h2" style={{ fontSize: 'clamp(34px, 4vw, 52px)', margin: '12px 0 28px' }}>
            <em>Find</em> Stories &amp; Packages
          </h1>

          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <input
              type="search"
              className="form-input"
              style={{ flex: '1 1 320px' }}
              placeholder="Search Toronto, Aruba, Tokyo, Los Angeles, packages..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Herman Photography"
            />
            <button type="submit" className="btn btn-dark">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          {filteredPackages.length > 0 && (
            <div style={{ marginBottom: '56px' }}>
              <p className="kicker" style={{ marginBottom: '18px' }}>
                Matching Packages ({filteredPackages.length})
              </p>
              <div className="services-pill-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                {filteredPackages.map((pkg) => (
                  <Link key={pkg.slug} to="/investments-top" className="service-spec-card">
                    <div className="service-spec-num">{pkg.priceLabel}</div>
                    <div className="service-spec-title">{pkg.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <p className="kicker" style={{ marginBottom: '24px' }}>
            {qLower ? `Matching Stories (${filteredProjects.length})` : `All Featured Stories (${filteredProjects.length})`}
          </p>

          {filteredProjects.length > 0 ? (
            <div className="gal-grid">
              {filteredProjects.map((proj) => (
                <GalleryCard key={proj.slug} project={proj} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <p>No stories matched “{query}”.</p>
              <Link className="btn btn-ghost" to="/portfolio" style={{ marginTop: '18px' }}>
                Browse All Portfolios
              </Link>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
