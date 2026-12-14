import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Wordmark from './Wordmark.jsx';
import SectionHeading from './SectionHeading.jsx';
import { INDUSTRIES } from '../data.js';
import { reveal } from '../reveal.js';

// Section 07 — Industries we serve
export default function Industries() {
  const [active, setActive] = useState(2);
  const industry = INDUSTRIES[active];

  return (
    <section className="section section-light" id="industries" aria-labelledby="industries-title">
      <div className="container">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries we serve"
          title="Designed Around Real"
          accent="Business Environments."
        />

        <div className="industries__layout" {...reveal(1)}>
          <div className="industries__grid" role="group" aria-label="Select an industry">
            {INDUSTRIES.map((ind, i) => (
              <button
                key={ind.name}
                type="button"
                className="industry-tile"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <Icon name={ind.icon} size={30} strokeWidth={1.5} />
                <span>{ind.short}</span>
              </button>
            ))}
          </div>

          <div className="industries__detail">
            <img key={industry.image} src={industry.image} alt="" loading="lazy" />
            <div className="industries__panel" aria-live="polite" key={industry.name}>
              <h3 className="industries__name">{industry.name}</h3>
              <p className="industries__challenge">{industry.challenge}</p>
              <p className="industries__label">Relevant solutions</p>
              <ul className="chip-list">
                {industry.products.map((p) => (
                  <li key={p} className="chip">
                    <Wordmark name={p} />
                  </li>
                ))}
              </ul>
              <Link to="/solutions" className="btn btn--primary btn--sm">
                Explore solutions <Icon name="arrow" size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
