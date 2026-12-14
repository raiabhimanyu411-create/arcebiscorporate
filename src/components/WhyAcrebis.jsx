import Icon from './Icon.jsx';
import { WHY, ALLIANCES } from '../data.js';
import { reveal } from '../reveal.js';

// Section 08 — Why ACREBIS, followed by global alliances
export default function WhyAcrebis() {
  return (
    <section className="section why" id="why-acrebis" aria-labelledby="why-title">
      <div className="container">
        <div className="why__layout">
          <div className="why__media" {...reveal(0, 'left')}>
            <img
              src="/images/team.jpg"
              alt="ACREBIS team reviewing an operations dashboard in Singapore"
              loading="lazy"
            />
          </div>

          <div className="why__content" {...reveal(1, 'right')}>
            <p className="eyebrow">Why ACREBIS</p>
            <h2 id="why-title" className="section-title">
              Operational Expertise. Technology Expertise.{' '}
              <span className="accent">Working Together.</span>
            </h2>
            <ul className="why__list">
              {WHY.map((w) => (
                <li key={w.title}>
                  <span className="why__check">
                    <Icon name="check" size={16} strokeWidth={3} />
                  </span>
                  <span>
                    <strong>{w.title}</strong>
                    <span>{w.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="alliances" {...reveal()}>
          <p className="alliances__label">
            <Icon name="globe" size={22} strokeWidth={1.6} /> Global alliances
          </p>
          <ul className="alliances__list">
            {ALLIANCES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
