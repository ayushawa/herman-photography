import React from 'react';
import { Link } from 'react-router-dom';
import { HERMAN_BRAND } from '../data/hermanContent';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="logo" to="/" aria-label={HERMAN_BRAND.name}>
              <img src={HERMAN_BRAND.logoLight} alt={HERMAN_BRAND.name} />
            </Link>
            <div className="foot-addr">
              {HERMAN_BRAND.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <a href={HERMAN_BRAND.emailHref} style={{ marginTop: '10px' }}>
                {HERMAN_BRAND.email}
              </a>
              <a href={HERMAN_BRAND.phoneHref}>{HERMAN_BRAND.phoneDash}</a>
              <Link to="/contact" style={{ color: '#d9bd80', marginTop: '6px' }}>
                Inquire about your date — let’s chat
              </Link>
            </div>
          </div>

          <div>
            <p className="foot-h">Studio</p>
            <ul>
              <li>
                <Link to="/about">About Herman</Link>
              </li>
              <li>
                <Link to="/investments-top">Investments &amp; Packages</Link>
              </li>
              <li>
                <Link to="/kind-words-1">Kind Words</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="foot-h">Portfolios</p>
            <ul>
              <li>
                <Link to="/portfolio">Portfolio Overview</Link>
              </li>
              <li>
                <Link to="/weddings-portfolio">Weddings Portfolio</Link>
              </li>
              <li>
                <Link to="/engagement-portfolio">Engagement Portfolio</Link>
              </li>
              <li>
                <Link to="/destination-weddings-portfolio">Destination Weddings</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="foot-h">Featured Stories</p>
            <ul>
              <li>
                <Link to="/stories/missy-and-matt-hollywood">Missy + Matt (Los Angeles)</Link>
              </li>
              <li>
                <Link to="/stories/vanessa-and-justin-aruba">Vanessa + Justin (Aruba)</Link>
              </li>
              <li>
                <Link to="/stories/jess-and-sam-tokyo">Jess + Sam (Tokyo)</Link>
              </li>
              <li>
                <Link to="/stories/vivien-and-jacky-knox-college">Vivien + Jacky (Toronto)</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-base">
          <div>
            <a href={HERMAN_BRAND.instagramUrl} target="_blank" rel="noreferrer">
              Instagram ({HERMAN_BRAND.instagramHandle})
            </a>
            <Link to="/search">Search Galleries</Link>
          </div>
          <div>
            <span>{HERMAN_BRAND.specialtyLine}</span>
            <span>© {new Date().getFullYear()} {HERMAN_BRAND.legalName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
