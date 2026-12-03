import React from 'react';
import { Link } from 'react-router-dom';
import { HERMAN_BRAND, HERMAN_INSTAGRAM_IMAGES } from '../data/hermanContent';

export default function InstagramAndStoriesBand({ stories = [] }) {
  const featuredThree = stories.slice(0, 3);

  return (
    <>
      <section className="sec">
        <div className="wrap">
          <div className="row-head">
            <div>
              <p className="kicker">Social media</p>
              <h2 className="h2" style={{ marginTop: '10px' }}>
                Instagram
              </h2>
            </div>
            <a
              className="text-link"
              href={HERMAN_BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              {HERMAN_BRAND.instagramHandle}
            </a>
          </div>
          <div className="ig-grid">
            {HERMAN_INSTAGRAM_IMAGES.map((item) => (
              <a
                key={item.id}
                className="ig"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.alt}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {featuredThree.length > 0 && (
        <section className="sec soft">
          <div className="wrap">
            <div className="row-head">
              <div>
                <p className="kicker">Real weddings &amp; sessions</p>
                <h2 className="h2" style={{ marginTop: '10px' }}>
                  Wedding Stories
                </h2>
              </div>
              <Link className="text-link" to="/weddings-portfolio">
                View all stories
              </Link>
            </div>
            <div className="blog-grid">
              {featuredThree.map((story) => (
                <Link key={story.slug} className="post" to={`/stories/${story.slug}`}>
                  <div className="post-img-wrap">
                    <img
                      className="post-img"
                      src={story.coverImage}
                      alt={story.title}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="post-title">{story.title}</h3>
                  <span className="post-more">Read story</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
