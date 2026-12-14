import SectionLink from './SectionLink.jsx';
import Icon from './Icon.jsx';
import SectionHeading from './SectionHeading.jsx';
import { VERTICALS } from '../data.js';
import { reveal } from '../reveal.js';

// Section 02 — Our three business verticals (the site's organising feature)
export default function Verticals() {
  return (
    <section className="section band verticals" id="verticals" aria-labelledby="verticals-title">
      <div className="container">
        <SectionHeading
          id="verticals-title"
          eyebrow="Our business verticals"
          title="Three Areas of Expertise."
          accent="One Commitment to Accuracy."
          inverse
        />

        <div className="verticals__grid">
          {VERTICALS.map((v, i) => (
            <article className="vertical" key={v.id} {...reveal(i + 1)}>
              <div className="vertical__icon">
                <Icon name={v.icon} size={36} strokeWidth={1.5} />
              </div>
              <h3 className="vertical__title">{v.title}</h3>
              <p className="vertical__tagline">{v.tagline}</p>
              <p className="vertical__desc">{v.description}</p>
              <ul className="vertical__products" aria-label={`${v.title} products`}>
                {v.products.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <SectionLink to={v.to} section={v.section} className="link-arrow link-arrow--inverse">
                {v.cta} <Icon name="arrow" size={18} strokeWidth={2} />
              </SectionLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
