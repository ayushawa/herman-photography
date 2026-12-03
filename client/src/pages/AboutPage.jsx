import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import CtaBand from '../components/CtaBand';
import InstagramAndStoriesBand from '../components/InstagramAndStoriesBand';
import { HERMAN_ABOUT_COPY } from '../data/hermanContent';
import { fetchPortfolioProjects } from '../services/api';

export default function AboutPage() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    fetchPortfolioProjects({ featured: 'true' })
      .then((res) => setStories(res || []))
      .catch(() => {});
  }, []);

  return (
    <Layout hasHero>
      <Helmet>
        <title>About — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Meet Herman S — Toronto wedding and destination photographer capturing candid, contemporary, and documentary love stories worldwide."
        />
      </Helmet>

      {/* Mango-style Inner Editorial Banner */}
      <section className="inner-banner">
        <img
          src="/assets/images/about/01-Color-Mix-Back.jpg"
          alt="About Herman Photography"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            {HERMAN_ABOUT_COPY.bannerGreeting}
          </p>
          <h1 className="inner-banner-title">{HERMAN_ABOUT_COPY.bannerTitle}</h1>
          <p className="inner-banner-sub">{HERMAN_ABOUT_COPY.bannerSub}</p>
        </div>
      </section>

      {/* Bio Storytelling Split Section */}
      <section className="sec">
        <div className="wrap split">
          <img
            className="split-img"
            src="/assets/images/about/DSC_5238.jpg"
            alt="Herman S — Principal Photographer at Herman Photography"
            style={{ objectPosition: 'center 25%' }}
          />
          <div className="stack">
            <p className="kicker">Toronto · Canada · Worldwide</p>
            <h2 className="h2">{HERMAN_ABOUT_COPY.bioHeading}</h2>
            <div className="body">
              {HERMAN_ABOUT_COPY.bioParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <Link className="btn btn-dark" to="/contact">
              <span className="live-dot" aria-hidden="true" />
              Let’s Chat About Your Big Day
            </Link>
          </div>
        </div>
      </section>

      {/* Mango Manifesto-style Customized Services Section */}
      <section className="sec soft">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <div className="stack">
              <p className="kicker">The Herman Experience</p>
              <h2 className="h2">Customized Wedding Services</h2>
              <p className="body" style={{ fontSize: '21px' }}>
                {HERMAN_ABOUT_COPY.servicesIntro}
              </p>
              <Link className="btn btn-ghost" to="/investments-top">
                View Investments &amp; Packages
              </Link>
            </div>

            <div className="services-pill-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', margin: 0 }}>
              {HERMAN_ABOUT_COPY.servicesList.map((service, idx) => (
                <div key={service} className="service-spec-card">
                  <div className="service-spec-num">0{idx + 1}</div>
                  <div className="service-spec-title">{service}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* My Fav Things (Mango 3-Column Editorial Grid) */}
      <section className="sec dark">
        <div className="wrap">
          <div className="center-head">
            <p className="kicker">Behind the Lens</p>
            <h2 className="h2">{HERMAN_ABOUT_COPY.favThingsHeading}</h2>
          </div>

          <div className="gal-grid">
            {HERMAN_ABOUT_COPY.favThings.map((item) => (
              <div key={item.title} className="g-card" style={{ cursor: 'default' }}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <div className="g-meta">
                  <h3 className="g-name" style={{ fontSize: '20px' }}>
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        kicker="LET’S CHAT ABOUT YOUR BIG DAY"
        heading="Secure Herman’s availability for your wedding"
        primaryLabel="Contact Me"
        primaryTo="/contact"
        secondaryLabel="Explore Portfolio"
        secondaryTo="/portfolio"
        bgImage="/assets/images/about/07-About-Call-To-Action.jpg"
      />

      <InstagramAndStoriesBand stories={stories} />
    </Layout>
  );
}
