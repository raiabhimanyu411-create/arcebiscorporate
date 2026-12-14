import Icon from './Icon.jsx';
import SectionHeading from './SectionHeading.jsx';
import { TECHNOLOGY } from '../data.js';
import { reveal } from '../reveal.js';

const STATUS_LABEL = { available: 'Available now', planned: 'On our roadmap' };

// Section 06 — Technology that powers our solutions
export default function Technology() {
  return (
    <section className="section" id="technology" aria-labelledby="technology-title">
      <div className="container">
        <SectionHeading
          id="technology-title"
          eyebrow="Technology that powers our solutions"
          title="Built for the Way"
          accent="Businesses Operate."
        />

        <div className="tech__grid">
          {TECHNOLOGY.map((t, i) => (
            <article className="tech" key={t.title} {...reveal(i % 3)}>
              <span className="tech__icon">
                <Icon name={t.icon} size={40} strokeWidth={1.4} />
              </span>
              <div>
                <h3 className="tech__title">{t.title}</h3>
                <p className="tech__detail">{t.detail}</p>
                <span className={`status status--${t.status}`}>{STATUS_LABEL[t.status]}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
