import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import GalleryCard from '../components/GalleryCard';
import CtaBand from '../components/CtaBand';
import InstagramAndStoriesBand from '../components/InstagramAndStoriesBand';
import {
  HERMAN_BRAND,
  HERO_SLIDES,
  HERMAN_ABOUT_COPY,
  SIGNATURE_FRAMES,
  FALLBACK_TESTIMONIALS,
  FALLBACK_PORTFOLIO_PROJECTS,
} from '../data/hermanContent';
import { fetchPortfolioProjects, fetchTestimonials } from '../services/api';

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [wordToggle, setWordToggle] = useState(0);
  const [projects, setProjects] = useState(FALLBACK_PORTFOLIO_PROJECTS);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [activeTesti, setActiveTesti] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 4500);
    const wordTimer = setInterval(() => {
      setWordToggle((w) => (w === 0 ? 1 : 0));
    }, 4500);
    return () => {
      clearInterval(slideTimer);
      clearInterval(wordTimer);
    };
  }, []);

  useEffect(() => {
    fetchPortfolioProjects({ featured: 'true' })
      .then((res) => setProjects(res || []))
      .catch(() => {});
    fetchTestimonials()
      .then((res) => {
        if (res && res.length > 0) setTestimonials(res);
      })
      .catch(() => {});
  }, []);

  const featuredCards = projects.slice(0, 9);
  const currentTesti = testimonials[activeTesti] || testimonials[0];

  return (
    <Layout hasHero isHome>
      <Helmet>
        <title>Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Herman Photography — Toronto Wedding Photographer specialized in destination weddings. Candid, contemporary, photojournalistic and documentary wedding photography worldwide."
        />
      </Helmet>

      {/* 1. MANGO-INSPIRED FULL-SCREEN CROSSFADING HERO */}
      <section className="hero" aria-label="Herman Photography Hero">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-img ${idx === slideIdx ? 'is-active' : ''}`}
            style={{ opacity: idx === slideIdx ? 1 : 0 }}
          />
        ))}
        <div className="hero-shade" />

        <div className="hero-mid">
          <p className="hero-sub-kicker">{HERMAN_BRAND.subTagline}</p>
          <div className="hero-words">
            <h1
              className="hero-word"
              style={{ opacity: wordToggle === 0 ? 1 : 0 }}
              aria-hidden={wordToggle !== 0}
            >
              <span>HERMAN</span>
              <span>PHOTOGRAPHY</span>
            </h1>
            <div
              className="hero-word"
              style={{ opacity: wordToggle === 1 ? 1 : 0 }}
              aria-hidden={wordToggle !== 1}
            >
              <span>WILDLY</span>
              <span>IN LOVE</span>
            </div>
          </div>

          <Link className="btn btn-gold" to="/investments-top">
            <span className="live-dot" aria-hidden="true" />
            Explore Packages &amp; Availability
          </Link>
        </div>

        <div className="hero-foot">
          <a className="tel-hide-sm" href={HERMAN_BRAND.phoneHref}>
            Call or text directly · {HERMAN_BRAND.phoneDisplay} · {HERMAN_BRAND.email}
          </a>
          <Link to="/portfolio">Explore the Portfolio →</Link>
        </div>
      </section>

      {/* 2. DARK EDITORIAL SPECIALTY BAR (MANGO .press PATTERN) */}
      <div className="press">
        <div className="wrap">
          <p className="kicker">Toronto Wedding Photographer · Specialized in Destination Weddings</p>
          <div className="press-in">
            <span className="press-item">Toronto</span>
            <span className="press-item">Markham</span>
            <span className="press-item">Mexico</span>
            <span className="press-item">Aruba</span>
            <span className="press-item">Punta Cana</span>
            <span className="press-item">Los Angeles</span>
            <span className="press-item">Tokyo</span>
          </div>
        </div>
      </div>

      {/* 3. FEATURED PORTFOLIO GALLERIES (MANGO 3-COLUMN PORTRAIT CARDS) */}
      <section className="sec" id="galleries">
        <div className="wrap">
          <div className="gal-head">
            <svg
              className="gal-globe"
              width="54"
              height="54"
              viewBox="0 0 54 54"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              aria-hidden="true"
            >
              <circle cx="27" cy="27" r="25" />
              <ellipse cx="27" cy="27" rx="9.5" ry="25" />
              <ellipse cx="27" cy="27" rx="18.5" ry="25" />
              <path d="M27 2v50M2 27h50" />
              <path d="M6 14.5c6 3.4 13 5 21 5s15-1.6 21-5M6 39.5c6-3.4 13-5 21-5s15 1.6 21 5" />
            </svg>

            <p className="gal-loc">
              <span>Toronto</span>
              <svg width="9" height="9" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                <path d="M5 0C5.4 3 7 4.6 10 5 7 5.4 5.4 7 5 10 4.6 7 3 5.4 0 5 3 4.6 4.6 3 5 0z" />
              </svg>
              <span>Canada</span>
              <svg width="9" height="9" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                <path d="M5 0C5.4 3 7 4.6 10 5 7 5.4 5.4 7 5 10 4.6 7 3 5.4 0 5 3 4.6 4.6 3 5 0z" />
              </svg>
              <span>Worldwide</span>
            </p>

            <h2 className="gal-h2">
              <em>For the Wildly</em> in Love
            </h2>
            <span className="gal-rule" aria-hidden="true" />
            <p className="kicker gal-sub">Featured Wedding &amp; Engagement Galleries</p>
          </div>

          <div className="gal-grid">
            {featuredCards.map((proj) => (
              <GalleryCard key={proj.slug} project={proj} />
            ))}
          </div>

          <div className="gal-foot">
            <Link className="btn btn-gold" to="/contact">
              <span className="live-dot" aria-hidden="true" />
              Check Availability
            </Link>
            <Link className="btn btn-ghost" to="/portfolio">
              Explore Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* 4. MEET HERMAN SPLIT SECTION (MANGO .sec.soft .split PATTERN) */}
      <section className="sec soft" id="meet-herman">
        <div className="wrap split">
          <motion.div
            className="stack"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="h2">Meet Herman</h2>
            <blockquote>
              <p className="quote">
                “From our first meeting, we knew we found the perfect photographer. He's very
                professional, kind and always goes above and beyond for his clients.”
              </p>
              <p className="cite">Vanessa &amp; Justin</p>
            </blockquote>
            <div className="body">
              <p>{HERMAN_ABOUT_COPY.bioParagraphs[0]}</p>
              <p>{HERMAN_ABOUT_COPY.bioParagraphs[1]}</p>
            </div>
            <Link className="btn btn-dark" to="/about">
              <span className="live-dot" aria-hidden="true" />
              Learn More About Herman
            </Link>
          </motion.div>

          <img
            className="split-img"
            src="/assets/images/home/herman_photography_about.jpg"
            alt="Herman Photography — Toronto Wedding Photographer"
            loading="lazy"
            style={{ objectPosition: 'center 25%' }}
          />
        </div>
      </section>

      {/* 5. DARK STORYTELLING SECTION (MANGO .sec.dark .life-head + .split PATTERN) */}
      <section className="sec dark">
        <div className="wrap">
          <div className="life-head">
            <p className="h2">Destination &amp; Local</p>
            <h2 className="life-h2">Clean, crisp &amp; contemporary storytelling</h2>
            <p className="kicker">Toronto · Markham · Mexico · Aruba · Punta Cana · Worldwide</p>
          </div>

          <div className="split">
            <img
              className="split-img"
              src="/assets/images/home/03-Explore-Portfolio.jpg"
              alt="Explore Herman Photography Portfolio"
              loading="lazy"
              style={{ height: '460px' }}
            />
            <div className="stack">
              <div className="body">
                <p>{HERMAN_ABOUT_COPY.bioParagraphs[2]}</p>
                <p>
                  All coverage includes fully edited, high-resolution files storylined in a
                  shareable slideshow, on a custom USB drive, and in a password-protected online
                  gallery—along with complimentary consultations, location scouting, vendor
                  referrals, and photographic timeline guidance.
                </p>
              </div>
              <Link className="btn btn-light" to="/investments-top">
                View Wedding Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 5-COLUMN SIGNATURE FRAMES STRIP (MANGO .pub-grid PATTERN) */}
      <section className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="center-head">
            <p className="kicker">Visual Arts &amp; Photojournalism</p>
          </div>
          <div className="pub-grid">
            {SIGNATURE_FRAMES.map((frame, i) => (
              <img key={i} src={frame.src} alt={frame.alt} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMIZED SERVICES SHOWCASE (MANGO .video SECTION PATTERN) */}
      <section className="sec">
        <div className="wrap">
          <div className="center-head">
            <p className="kicker">Full-Service Wedding Coverage</p>
            <h2 className="h2">The Herman Experience</h2>
          </div>

          <Link className="video-frame" to="/investments-top">
            <img
              src="/assets/images/destination/herman-photography-toronto-wedding-photography-destination-wedding_3600.jpg"
              alt="Herman Photography customized wedding experience"
              loading="lazy"
            />
            <div className="video-overlay-card">
              <p className="kicker" style={{ color: '#f3e3b8', marginBottom: '10px' }}>
                Toronto &amp; Worldwide
              </p>
              <h3
                className="serif"
                style={{ fontSize: 'clamp(26px, 3.4vw, 44px)', fontStyle: 'italic', fontWeight: 400 }}
              >
                {HERMAN_ABOUT_COPY.servicesIntro}
              </h3>
            </div>
          </Link>

          <div className="services-pill-grid">
            {HERMAN_ABOUT_COPY.servicesList.map((srv, idx) => (
              <div key={srv} className="service-spec-card">
                <div className="service-spec-num">0{idx + 1}</div>
                <div className="service-spec-title">{srv}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. KIND WORDS / TESTIMONIALS (MANGO INTERACTIVE TABBED SHOWCASE) */}
      <section className="sec soft" id="kind-words">
        <div className="wrap">
          <h2 className="kicker" style={{ fontSize: '14px', color: '#0d0d0d', marginBottom: '8px' }}>
            Kind Words
          </h2>
          <p className="kicker" style={{ marginBottom: '36px' }}>
            What couples say about Herman Photography
          </p>

          {currentTesti && (
            <div className="t-item">
              <img
                className="t-img"
                src={currentTesti.coverImage}
                alt={currentTesti.coupleName}
                loading="lazy"
              />
              <div className="stack">
                <h4 className="t-name">{currentTesti.coupleName}</h4>
                <p className="t-sub">{currentTesti.headline}</p>
                <p className="t-body">{currentTesti.review}</p>
                <Link
                  className="text-link"
                  to={currentTesti.legacyPath || `/kind-words-1/${currentTesti.slug}`}
                >
                  Read more →
                </Link>
              </div>
            </div>
          )}

          <div className="t-tabs">
            {testimonials.map((t, idx) => (
              <button
                key={t.slug}
                type="button"
                className={`t-tab ${idx === activeTesti ? 'on' : ''}`}
                onClick={() => setActiveTesti(idx)}
              >
                {t.coupleName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FULL-BLEED CTA BAND */}
      <CtaBand />

      {/* 10. INSTAGRAM + STORIES PREVIEW */}
      <InstagramAndStoriesBand stories={projects} />
    </Layout>
  );
}
