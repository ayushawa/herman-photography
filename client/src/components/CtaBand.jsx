import React from 'react';
import { Link } from 'react-router-dom';

export default function CtaBand({
  kicker = 'LET’S CHAT ABOUT YOUR BIG DAY',
  heading = 'Ready to capture your love story?',
  primaryLabel = 'Contact Herman',
  primaryTo = '/contact',
  secondaryLabel = 'View Investments',
  secondaryTo = '/investments-top',
  bgImage = '/assets/images/about/07-About-Call-To-Action.jpg',
}) {
  return (
    <section className="band">
      <img src={bgImage} alt="Herman Photography destination wedding celebration" loading="lazy" />
      <div className="band-in">
        <p className="kicker" style={{ color: '#f3e3b8' }}>
          {kicker}
        </p>
        <h2 className="h2" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
          {heading}
        </h2>
        <div className="btn-row">
          <Link className="btn btn-gold" to={primaryTo}>
            <span className="live-dot" aria-hidden="true" />
            {primaryLabel}
          </Link>
          <Link className="btn btn-ghost-inv" to={secondaryTo}>
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
