import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import Lightbox from '../components/Lightbox';
import CtaBand from '../components/CtaBand';
import { fetchPortfolioBySlug, fetchPortfolioProjects } from '../services/api';

export default function WeddingStoryPage() {
  const { slug } = useParams();
  const [story, setStory] = useState(null);
  const [allStories, setAllStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchPortfolioBySlug(slug), fetchPortfolioProjects()])
      .then(([item, list]) => {
        setStory(item);
        setAllStories(list || []);
      })
      .catch(() => {
        setStory(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <Layout>
        <section className="sec">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <p className="kicker">Loading story...</p>
          </div>
        </section>
      </Layout>
    );
  }

  if (!story) {
    return (
      <Layout>
        <section className="sec">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <h1 className="h2">Wedding Story Not Found</h1>
            <p style={{ margin: '20px 0' }}>
              Explore all of Herman Photography’s wedding, engagement, and destination collections.
            </p>
            <Link className="btn btn-dark" to="/portfolio">
              Return to Portfolio
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const currentIdx = allStories.findIndex((s) => s.slug === story.slug);
  const prevStory = currentIdx > 0 ? allStories[currentIdx - 1] : null;
  const nextStory = currentIdx >= 0 && currentIdx < allStories.length - 1 ? allStories[currentIdx + 1] : null;

  return (
    <Layout hasHero>
      <Helmet>
        <title>{story.title} — Herman Photography</title>
        <meta name="description" content={story.description} />
      </Helmet>

      {/* Mango Single Gallery Parallax-style Full Banner */}
      <section className="inner-banner" style={{ minHeight: '82vh' }}>
        <img src={story.bannerImage || story.coverImage} alt={story.title} />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            {story.badge || 'Herman Photography Story'}
          </p>
          <h1 className="inner-banner-title">{story.coupleNames}</h1>
          <p
            className="sans"
            style={{
              fontSize: '15px',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            {story.location}
          </p>
        </div>
      </section>

      {/* Mango Story Intro: Rotated Vertical DETAILS Label + Editorial Narrative */}
      <section className="sec">
        <div className="wrap">
          <div className="story-intro-grid">
            <div className="story-details-wrap">
              <h2 className="story-vertical-label">DETAILS</h2>
              <div className="story-meta-list">
                <div className="story-meta-row">
                  <span className="story-meta-key">Photography</span>
                  <span className="story-meta-val">
                    {story.details?.photographer || 'Herman Photography (HerMan S)'}
                  </span>
                </div>
                <div className="story-meta-row">
                  <span className="story-meta-key">Location</span>
                  <span className="story-meta-val">
                    {story.details?.location || story.location}
                  </span>
                </div>
                <div className="story-meta-row">
                  <span className="story-meta-key">Collection</span>
                  <span className="story-meta-val">
                    {story.details?.collection || story.category}
                  </span>
                </div>
                <div className="story-meta-row">
                  <span className="story-meta-key">Approach</span>
                  <span className="story-meta-val">
                    {story.details?.style || 'Candid, Contemporary & Documentary'}
                  </span>
                </div>
                {story.details?.coverage && (
                  <div className="story-meta-row">
                    <span className="story-meta-key">Coverage</span>
                    <span className="story-meta-val">{story.details.coverage}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="stack">
              <h2 className="h2" style={{ fontSize: '28px' }}>
                {story.title}
              </h2>
              <div className="body">
                <p>{story.description}</p>
                {story.storySections?.map((sec, i) => (
                  <div key={i} style={{ marginTop: '24px' }}>
                    <h3
                      className="sans"
                      style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      {sec.heading}
                    </h3>
                    <p>{sec.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mango Gallery Grid + Lightbox */}
      <section className="sec soft" style={{ paddingTop: '64px' }}>
        <div className="wrap">
          <div className="editorial-gallery-grid">
            {story.galleryImages.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View ${story.coupleNames} photograph ${idx + 1}`}
              >
                <img src={img.url} alt={img.alt || story.title} loading="lazy" />
              </button>
            ))}
          </div>

          {/* Prev / All / Next Story Navigation (Mango lqd-pf-meta-nav) */}
          <div className="story-nav">
            <div>
              {prevStory ? (
                <Link className="text-link" to={`/stories/${prevStory.slug}`}>
                  ← {prevStory.coupleNames}
                </Link>
              ) : (
                <span className="kicker">Beginning of Stories</span>
              )}
            </div>
            <Link className="btn btn-ghost" to="/portfolio">
              All Galleries
            </Link>
            <div>
              {nextStory ? (
                <Link className="text-link" to={`/stories/${nextStory.slug}`}>
                  {nextStory.coupleNames} →
                </Link>
              ) : (
                <Link className="text-link" to="/contact">
                  Inquire About Your Date →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        images={story.galleryImages}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />

      <CtaBand />
    </Layout>
  );
}
