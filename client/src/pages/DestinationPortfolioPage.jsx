import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import GalleryCard from '../components/GalleryCard';
import Lightbox from '../components/Lightbox';
import CtaBand from '../components/CtaBand';
import { DESTINATION_SEQUENCE } from '../data/hermanContent';
import { fetchPortfolioProjects } from '../services/api';

export default function DestinationPortfolioPage() {
  const [stories, setStories] = useState([]);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    fetchPortfolioProjects({ category: 'destination' })
      .then((res) => setStories(res || []))
      .catch(() => {});
  }, []);

  return (
    <Layout hasHero>
      <Helmet>
        <title>Destination Weddings — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Destination wedding photography by Herman S across Aruba, Mexico, Punta Cana, Los Angeles, and worldwide."
        />
      </Helmet>

      <section className="inner-banner">
        <img
          src="/assets/images/destination/herman-photography-toronto-wedding-photography-destination-wedding_.jpg"
          alt="Herman Photography Destination Weddings"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            Mexico · Aruba · Punta Cana · Los Angeles · Worldwide
          </p>
          <h1 className="inner-banner-title">DESTINATION WEDDINGS</h1>
          <p className="inner-banner-sub">
            Documenting love stories from Toronto to sun-drenched shores worldwide
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="gal-head">
            <p className="gal-loc">
              <span>Aruba</span>
              <span>Los Angeles</span>
              <span>Worldwide</span>
            </p>
            <h2 className="gal-h2">
              <em>Destination</em> Wedding Stories
            </h2>
            <span className="gal-rule" aria-hidden="true" />
            <p
              style={{
                maxWidth: '38em',
                fontSize: '20px',
                color: '#5a5a5a',
                marginTop: '10px',
              }}
            >
              From breathtaking beaches in Mexico to exotic locations like Aruba and Punta Cana,
              Herman travels worldwide to capture destination celebrations with clean, crisp, and
              unscripted storytelling.
            </p>
          </div>

          {stories.length > 0 && (
            <div className="gal-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              {stories.map((proj) => (
                <GalleryCard key={proj.slug} project={proj} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <div className="center-head">
            <p className="kicker">24 Curated Destination Frames</p>
            <h2 className="h2">Destination Weddings Gallery</h2>
          </div>

          <div className="editorial-gallery-grid">
            {DESTINATION_SEQUENCE.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open destination wedding photograph ${idx + 1} in lightbox`}
              >
                <img src={img.url} alt={img.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={DESTINATION_SEQUENCE}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />

      <CtaBand
        kicker="PLANNING A DESTINATION WEDDING?"
        heading="Bring Herman Photography anywhere in the world"
        primaryLabel="Check Travel Availability"
        primaryTo="/contact"
        secondaryLabel="Destination Packages"
        secondaryTo="/investments-top"
      />
    </Layout>
  );
}
