import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import GalleryCard from '../components/GalleryCard';
import Lightbox from '../components/Lightbox';
import CtaBand from '../components/CtaBand';
import {
  ENGAGEMENT_FEATURED_SEQUENCE,
  ENGAGEMENT_GALLERY_SEQUENCE,
} from '../data/hermanContent';
import { fetchPortfolioProjects } from '../services/api';

export default function EngagementPortfolioPage({ defaultTab = 'featured' }) {
  const [stories, setStories] = useState([]);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    fetchPortfolioProjects({ category: 'engagement' })
      .then((res) => setStories(res || []))
      .catch(() => {});
  }, []);

  const displayedPhotos =
    activeTab === 'gallery' ? ENGAGEMENT_GALLERY_SEQUENCE : ENGAGEMENT_FEATURED_SEQUENCE;

  return (
    <Layout hasHero>
      <Helmet>
        <title>Engagement — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Engagement and pre-wedding photography by Herman Photography across Toronto, Knox College, Tokyo, and Las Vegas."
        />
      </Helmet>

      <section className="inner-banner">
        <img
          src="/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0072_7757_copy.jpg"
          alt="Herman Photography Engagement Portfolio"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            Pre-Wedding &amp; Engagement Sessions
          </p>
          <h1 className="inner-banner-title">ENGAGEMENT</h1>
          <p className="inner-banner-sub">
            Toronto landmarks, Tokyo avenues &amp; intimate outdoor adventures
          </p>
        </div>
      </section>

      {stories.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="gal-head">
              <p className="gal-loc">
                <span>Toronto</span>
                <span>Tokyo</span>
                <span>Las Vegas</span>
              </p>
              <h2 className="gal-h2">
                <em>Engagement</em> Stories
              </h2>
              <span className="gal-rule" aria-hidden="true" />
            </div>

            <div className="gal-grid">
              {stories.map((proj) => (
                <GalleryCard key={proj.slug} project={proj} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec soft">
        <div className="wrap">
          <div className="center-head">
            <p className="kicker">Full Collection</p>
            <h2 className="h2">Engagement Photography Gallery</h2>
          </div>

          <div className="filter-pills">
            <button
              type="button"
              className={`t-tab ${activeTab === 'featured' ? 'on' : ''}`}
              onClick={() => setActiveTab('featured')}
            >
              Engagement Portfolio ({ENGAGEMENT_FEATURED_SEQUENCE.length})
            </button>
            <button
              type="button"
              className={`t-tab ${activeTab === 'gallery' ? 'on' : ''}`}
              onClick={() => setActiveTab('gallery')}
            >
              Complete Engagement Gallery ({ENGAGEMENT_GALLERY_SEQUENCE.length})
            </button>
          </div>

          <div className="editorial-gallery-grid">
            {displayedPhotos.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open engagement photograph ${idx + 1} in lightbox`}
              >
                <img src={img.url} alt={img.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={displayedPhotos}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />

      <CtaBand
        kicker="PRE-WEDDING & ENGAGEMENT SESSIONS"
        heading="Plan your engagement session with Herman"
        primaryLabel="Book a Consultation"
        primaryTo="/contact"
        secondaryLabel="View Packages"
        secondaryTo="/investments-top"
      />
    </Layout>
  );
}
