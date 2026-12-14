import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import SectionLink from '../components/SectionLink.jsx';
import Wordmark from '../components/Wordmark.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import SolutionFinder from '../components/SolutionFinder.jsx';
import ClosingCta from '../components/ClosingCta.jsx';
import { VERTICALS, PRODUCTS } from '../data.js';
import { DETAILS } from '../productDetails.js';
import { reveal } from '../reveal.js';

const COMPARE = [
  { label: 'Who counts', a: 'Our experienced professional teams', b: 'Your own employees' },
  { label: 'Devices', a: 'Our scanning technology', b: 'Smartphones and existing devices' },
  { label: 'Visibility', a: 'Structured, traceable reporting', b: 'Real-time progress and audit-ready reports' },
  { label: 'Best when', a: 'You want stocktakes handled for you', b: 'You want control and flexibility in-house' },
];

function ProductRow({ product, flip, index }) {
  const detail = DETAILS[product.id];
  return (
    <article className={`solution-row ${flip ? 'solution-row--flip' : ''}`}>
      <div className="solution-row__media" {...reveal(0, flip ? 'right' : 'left')}>
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="solution-row__index">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="solution-row__body" {...reveal(1, flip ? 'left' : 'right')}>
        <p className="solution-row__category">{product.category}</p>
        <h3 className="solution-row__name">
          <Wordmark name={product.name} />
        </h3>
        <p className="solution-row__desc">{product.description}</p>
        <ul className="check-list">
          {detail.capabilities.slice(0, 4).map((c) => (
            <li key={c.title}>
              <span className="check-list__icon">
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
              {c.title}
            </li>
          ))}
        </ul>
        <div className="btn-row">
          <Link to={`/solutions/${product.id}`} className="btn btn--primary btn--sm">
            {product.primary} <Icon name="arrow" size={18} strokeWidth={2} />
          </Link>
          <SectionLink to={`/solutions/${product.id}`} section="contact" className="btn btn--secondary btn--sm">
            {product.secondary}
          </SectionLink>
        </div>
      </div>
    </article>
  );
}

export default function Solutions() {
  let count = 0;

  return (
    <>
      <section className="page-hero band">
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <Breadcrumb inverse items={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]} />
          <p className="eyebrow anim-in" style={{ '--d': '80ms' }}>Our solutions</p>
          <h1 className="page-hero__title">
            <span className="anim-line" style={{ '--d': '160ms' }}><span>Five Specialised Solutions.</span></span>{' '}
            <span className="anim-line page-hero__accent" style={{ '--d': '280ms' }}><span>One Connected Purpose.</span></span>
          </h1>
          <p className="page-hero__lead anim-in" style={{ '--d': '420ms' }}>
            Professional services and enterprise software that verify inventory, establish
            asset accountability and drive consistent retail execution.
          </p>
          <ul className="page-hero__jump anim-in" style={{ '--d': '540ms' }}>
            {VERTICALS.map((v) => (
              <li key={v.id}>
                <SectionLink section={v.id}>
                  <Icon name={v.icon} size={22} />
                  <span>
                    <strong>{v.title}</strong>
                    <span>{v.tagline}</span>
                  </span>
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {VERTICALS.map((v, vi) => {
        const products = PRODUCTS.filter((p) => p.vertical === v.id);
        return (
          <section
            key={v.id}
            id={v.id}
            className={`section ${vi % 2 === 1 ? 'section-light' : ''}`}
            aria-labelledby={`${v.id}-title`}
          >
            <div className="container">
              <SectionHeading
                id={`${v.id}-title`}
                eyebrow={v.title}
                title={v.tagline}
                intro={v.description}
              />
              <div className="solution-rows">
                {products.map((p) => {
                  const i = count++;
                  return <ProductRow key={p.id} product={p} flip={i % 2 === 1} index={i} />;
                })}
              </div>

              {v.id === 'inventory' && (
                <div className="compare" {...reveal()}>
                  <h3 className="compare__title">Full service or self service?</h3>
                  <p className="compare__intro">
                    Both approaches deliver accurate, verifiable inventory. The difference is who
                    does the counting.
                  </p>
                  <div className="compare__table" role="table" aria-label="ACCUKOUNT360 compared with ACCUKOUNT">
                    <div className="compare__row compare__row--head" role="row">
                      <span role="columnheader" />
                      <span role="columnheader"><Wordmark name="ACCUKOUNT360" /></span>
                      <span role="columnheader"><Wordmark name="ACCUKOUNT" /></span>
                    </div>
                    {COMPARE.map((row) => (
                      <div className="compare__row" role="row" key={row.label}>
                        <span role="rowheader">{row.label}</span>
                        <span role="cell">{row.a}</span>
                        <span role="cell">{row.b}</span>
                      </div>
                    ))}
                    <div className="compare__row compare__row--foot" role="row">
                      <span role="cell" />
                      <span role="cell">
                        <SectionLink to="/solutions/accukount360" section="contact" className="link-arrow">
                          Request a Quote <Icon name="arrow" size={18} strokeWidth={2} />
                        </SectionLink>
                      </span>
                      <span role="cell">
                        <SectionLink to="/solutions/accukount" section="contact" className="link-arrow">
                          Request a Demo <Icon name="arrow" size={18} strokeWidth={2} />
                        </SectionLink>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <SolutionFinder />
      <ClosingCta
        title="Not Sure Which Solution Fits?"
        lead="Tell us what you need to verify or improve. Our team will help you choose the right approach."
        secondary={{ label: 'Back to Home', to: '/' }}
      />
    </>
  );
}
