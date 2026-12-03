import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import CtaBand from '../components/CtaBand';
import { FALLBACK_TESTIMONIALS } from '../data/hermanContent';
import { fetchTestimonials, fetchTestimonialBySlug } from '../services/api';

export default function KindWordsPage() {
  const { slug } = useParams();
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchTestimonials()
      .then((res) => {
        if (res && res.length > 0) setTestimonials(res);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!slug) {
      setSelected(null);
      return;
    }
    const localMatch = testimonials.find((t) => t.slug === slug);
    if (localMatch) setSelected(localMatch);
    fetchTestimonialBySlug(slug)
      .then((res) => {
        if (res) setSelected(res);
      })
      .catch(() => {});
  }, [slug, testimonials]);

  if (slug && selected) {
    const other = testimonials.find((t) => t.slug !== selected.slug);
    return (
      <Layout hasHero>
        <Helmet>
          <title>{selected.coupleName} — Kind Words — Herman Photography</title>
          <meta name="description" content={selected.review} />
        </Helmet>

        <section className="inner-banner" style={{ minHeight: '64vh' }}>
          <img src={selected.coverImage} alt={selected.coupleName} />
          <div className="inner-banner-content">
            <p className="kicker" style={{ color: '#f3e3b8' }}>
              Kind Words · {selected.location}
            </p>
            <h1 className="inner-banner-title">{selected.coupleName}</h1>
            <p className="inner-banner-sub">{selected.headline}</p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap" style={{ maxWidth: '820px' }}>
            <p className="kicker" style={{ marginBottom: '20px' }}>
              {selected.author} · {selected.publishedDate}
            </p>
            <div className="body" style={{ fontSize: '22px' }}>
              {(selected.paragraphs || [selected.review]).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="story-nav">
              <Link className="text-link" to="/kind-words-1">
                ← All Kind Words
              </Link>
              {other && (
                <Link
                  className="text-link"
                  to={other.legacyPath || `/kind-words-1/${other.slug}`}
                >
                  Next: {other.coupleName} →
                </Link>
              )}
            </div>
          </div>
        </section>

        <CtaBand />
      </Layout>
    );
  }

  return (
    <Layout hasHero>
      <Helmet>
        <title>Kind Words — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Read heartfelt client testimonials and kind words from couples photographed by Herman Photography."
        />
      </Helmet>

      <section className="inner-banner" style={{ minHeight: '62vh' }}>
        <img
          src="/assets/images/home/08-Kind-Words-Back.jpg"
          alt="Kind Words — Herman Photography Testimonials"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            Client Testimonials
          </p>
          <h1 className="inner-banner-title">KIND WORDS</h1>
          <p className="inner-banner-sub">Stories &amp; reflections from our couples</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          {testimonials.map((item, idx) => (
            <div key={item.slug} className="pkg-split">
              {idx % 2 === 0 && (
                <img
                  className="pkg-img"
                  src={item.coverImage}
                  alt={item.coupleName}
                  loading="lazy"
                />
              )}

              <div className="stack">
                <p className="kicker">
                  {item.location} · {item.publishedDate}
                </p>
                <h2 className="h2">{item.coupleName}</h2>
                <p className="t-sub">{item.headline}</p>
                <div className="body">
                  {(item.paragraphs || [item.review]).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <Link
                  className="btn btn-dark"
                  to={item.legacyPath || `/kind-words-1/${item.slug}`}
                >
                  Read Full Story
                </Link>
              </div>

              {idx % 2 === 1 && (
                <img
                  className="pkg-img"
                  src={item.coverImage}
                  alt={item.coupleName}
                  loading="lazy"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
