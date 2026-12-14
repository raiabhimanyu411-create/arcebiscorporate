import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionLink from './SectionLink.jsx';

// Section 01 — Hero banner (animates in on load)
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        <img src="/images/hero.jpg" alt="" className="hero__img" fetchpriority="high" />
        <div className="hero__scan" />
        <div className="hero__fade" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow anim-in" style={{ '--d': '100ms' }}>
            Founded in Singapore • Built for Global Enterprises
          </p>
          <h1 className="hero__title">
            <span className="anim-line" style={{ '--d': '200ms' }}>
              <span>Turn Operational</span>
            </span>{' '}
            <span className="anim-line" style={{ '--d': '320ms' }}>
              <span>Reality into</span>
            </span>{' '}
            <span className="anim-line accent" style={{ '--d': '440ms' }}>
              <span>Trusted Action.</span>
            </span>
          </h1>
          <p className="hero__lead anim-in" style={{ '--d': '620ms' }}>
            Enterprise software and professional services that help businesses verify
            inventory, manage physical assets and execute consistently across retail
            locations.
          </p>
          <div className="btn-row anim-in" style={{ '--d': '760ms' }}>
            <Link to="/solutions" className="btn btn--primary">
              Explore Our Solutions <Icon name="arrow" size={20} strokeWidth={2} />
            </Link>
            <SectionLink section="contact" className="btn btn--secondary">
              Talk to Our Team
            </SectionLink>
          </div>
        </div>

        <div className="hero__badge float-card" role="status">
          <span className="hero__badge-icon">
            <svg className="draw-check" width="30" height="30" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true">
              <circle cx="12" cy="12" r="9" pathLength="1" />
              <path d="m8 12.3 2.8 2.8L16.2 9.6" pathLength="1" />
            </svg>
          </span>
          <span>
            <strong>Inventory verified</strong>
            <span>Count complete</span>
          </span>
        </div>
      </div>
    </section>
  );
}
