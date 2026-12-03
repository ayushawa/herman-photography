import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import GalleryCard from '../components/GalleryCard';
import Lightbox from '../components/Lightbox';
import CtaBand from '../components/CtaBand';
import {
  WEDDING_GALLERY_SEQUENCE,
  CURATED_WEDDING_SEQUENCE,
} from '../data/hermanContent';
import { fetchPortfolioProjects } from '../services/api';

export default function WeddingsPortfolioPage({ defaultTab = 'all' }) {
  const [stories, setStories] = useState([]);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    fetchPortfolioProjects({ category: 'weddings' })
      .then((res) => setStories(res || []))
      .catch(() => {});
  }, []);

  const displayedPhotos =
    activeTab === 'curated'
      ? CURATED_WEDDING_SEQUENCE
      : activeTab === 'gallery'
        ? WEDDING_GALLERY_SEQUENCE
        : [...CURATED_WEDDING_SEQUENCE, ...WEDDING_GALLERY_SEQUENCE];

  return (
    <Layout hasHero>
      <Helmet>
        <title>Weddings — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Explore Herman Photography's Toronto wedding portfolio, real couple stories, and wedding day gallery."
        />
      </Helmet>

      {/* Mango-style Inner Editorial Banner */}
      <section className="inner-banner">
        <img
          src="/assets/images/weddings/cecilia_raymond_BEST_0007_5853.jpg"
          alt="Herman Photography Weddings Portfolio"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            Toronto &amp; Beyond
          </p>
          <h1 className="inner-banner-title">WEDDINGS</h1>
          <p className="inner-banner-sub">
            Candid, contemporary &amp; documentary wedding storytelling
          </p>
        </div>
      </section>

      {/* Individual Wedding Stories Grid (Mango Galleries Pattern) */}
      <section className="sec">
        <div className="wrap">
          <div className="gal-head">
            <p className="gal-loc">
              <span>Featured</span>
              <span>Toronto Weddings</span>
            </p>
            <h2 className="gal-h2">
              <em>Real Wedding</em> Stories
            </h2>
            <span className="gal-rule" aria-hidden="true" />
            <p className="kicker gal-sub">Select any celebration to view the full story</p>
          </div>

          <div className="gal-grid">
            {stories.map((proj) => (
              <GalleryCard key={proj.slug} project={proj} />
            ))}
          </div>

          <div className="gal-foot">
            <Link className="btn btn-ghost" to="/destination-weddings-portfolio">
              View Destination Weddings
            </Link>
            <Link className="btn btn-ghost" to="/engagement-portfolio">
              View Engagement Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Full Original Herman Wedding Gallery Sequence with Lightbox */}
      <section className="sec soft" id="wedding-gallery-grid">
        <div className="wrap">
          <div className="center-head">
            <p className="kicker">Complete Sequence</p>
            <h2 className="h2">Wedding Photography Gallery</h2>
          </div>

          <div className="filter-pills">
            <button
              type="button"
              className={`t-tab ${activeTab === 'all' ? 'on' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Wedding Frames ({CURATED_WEDDING_SEQUENCE.length + WEDDING_GALLERY_SEQUENCE.length})
            </button>
            <button
              type="button"
              className={`t-tab ${activeTab === 'curated' ? 'on' : ''}`}
              onClick={() => setActiveTab('curated')}
            >
              Featured Highlights ({CURATED_WEDDING_SEQUENCE.length})
            </button>
            <button
              type="button"
              className={`t-tab ${activeTab === 'gallery' ? 'on' : ''}`}
              onClick={() => setActiveTab('gallery')}
            >
              Wedding Gallery ({WEDDING_GALLERY_SEQUENCE.length})
            </button>
          </div>

          <div className="editorial-gallery-grid">
            {displayedPhotos.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open wedding photograph ${idx + 1} in lightbox`}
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

      <CtaBand />
    </Layout>
  );
}
