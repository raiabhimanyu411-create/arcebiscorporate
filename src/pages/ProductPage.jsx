import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import SectionLink from '../components/SectionLink.jsx';
import Wordmark from '../components/Wordmark.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ClosingCta from '../components/ClosingCta.jsx';
import NotFound from './NotFound.jsx';
import { PRODUCTS, INDUSTRIES } from '../data.js';
import { DETAILS, VERTICAL_LABELS } from '../productDetails.js';
import { reveal } from '../reveal.js';

export default function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return <NotFound />;

  const detail = DETAILS[product.id];
  const industries = INDUSTRIES.filter((i) => i.products.includes(product.name));
  const others = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <>
      {/* Product hero */}
      <section className="product-hero">
        <div className="container product-hero__inner">
          <div className="product-hero__content">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Solutions', to: '/solutions' },
                { label: product.name },
              ]}
            />
            <p className="eyebrow anim-in" style={{ '--d': '80ms' }}>
              {VERTICAL_LABELS[product.vertical]}
            </p>
            <h1 className="product-hero__name anim-in" style={{ '--d': '160ms' }}>
              <Wordmark name={product.name} />
            </h1>
            <p className="product-hero__category anim-in" style={{ '--d': '240ms' }}>
              {product.category}
            </p>
            <p className="product-hero__headline anim-in" style={{ '--d': '320ms' }}>
              {detail.headline}
            </p>
            <p className="product-hero__desc anim-in" style={{ '--d': '400ms' }}>
              {product.description}
            </p>
            <div className="btn-row anim-in" style={{ '--d': '480ms' }}>
              <SectionLink section="contact" className="btn btn--primary">
                {detail.primary} <Icon name="arrow" size={20} strokeWidth={2} />
              </SectionLink>
              <SectionLink section="how-it-works" className="btn btn--secondary">
                See How It Works
              </SectionLink>
            </div>
          </div>

          <div className="product-hero__visual anim-zoom" style={{ '--d': '200ms' }}>
            <div className="product-hero__frame">
              <img src={product.image} alt={product.imageAlt} />
              <div className="hero__scan" aria-hidden="true" />
            </div>
            <div className="product-hero__badge float-card" role="status">
              <span className="hero__badge-icon">
                <svg className="draw-check" width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                  aria-hidden="true">
                  <circle cx="12" cy="12" r="9" pathLength="1" />
                  <path d="m8 12.3 2.8 2.8L16.2 9.6" pathLength="1" />
                </svg>
              </span>
              <span>
                <strong>{detail.badge.title}</strong>
                <span>{detail.badge.text}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="section" aria-labelledby="challenge-title">
        <div className="container">
          <SectionHeading
            id="challenge-title"
            eyebrow="The challenge"
            title="What gets in the way"
            accent="of accurate results."
          />
          <div className="challenge__grid">
            {detail.challenges.map((c, i) => (
              <article className="challenge" key={c.title} {...reveal(i)}>
                <span className="challenge__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="challenge__title">{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section-light" aria-labelledby="capabilities-title">
        <div className="container">
          <SectionHeading
            id="capabilities-title"
            eyebrow="Key capabilities"
            title={`What ${product.name}`}
            accent="brings to your operation."
          />
          <div className="capability__grid">
            {detail.capabilities.map((c, i) => (
              <article className="capability" key={c.title} {...reveal(i % 3)}>
                <span className="capability__icon">
                  <Icon name={c.icon} size={30} strokeWidth={1.5} />
                </span>
                <h3 className="capability__title">{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section band" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <SectionHeading
            id="how-title"
            eyebrow="How it works"
            title="From physical reality"
            accent="to business action."
            inverse
          />
          <ol className="timeline" {...reveal(0, 'steps')}>
            {detail.steps.map((s, i) => (
              <li className="timeline__step" key={s.title} style={{ '--i': i }}>
                <span className="timeline__dot">{i + 1}</span>
                <h3 className="timeline__title">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      {industries.length > 0 && (
        <section className="section" aria-labelledby="industries-title">
          <div className="container">
            <SectionHeading
              id="industries-title"
              eyebrow="Industries"
              title="Where"
              accent={`${product.name} fits.`}
            />
            <ul className="industry-strip">
              {industries.map((ind, i) => (
                <li key={ind.name} {...reveal(i % 4, 'zoom')}>
                  <SectionLink to="/" section="industries" className="industry-strip__item">
                    <span className="industry-strip__icon">
                      <Icon name={ind.icon} size={28} strokeWidth={1.5} />
                    </span>
                    <strong>{ind.name}</strong>
                    <span>{ind.challenge}</span>
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other solutions */}
      <section className="section section-light" aria-labelledby="others-title">
        <div className="container">
          <SectionHeading
            id="others-title"
            eyebrow="Explore more"
            title="Other ACREBIS"
            accent="solutions."
          />
          <div className="mini-cards">
            {others.map((p, i) => (
              <Link to={`/solutions/${p.id}`} className="mini-card" key={p.id} {...reveal(i)}>
                <span className="mini-card__media">
                  <img src={p.image} alt="" loading="lazy" />
                </span>
                <span className="mini-card__body">
                  <strong><Wordmark name={p.name} /></strong>
                  <span>{p.category}</span>
                  <span className="link-arrow">
                    Learn more <Icon name="arrow" size={16} strokeWidth={2} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title={`Ready to Talk About ${product.name}?`}
        lead="Tell us about your locations, volumes and goals. We will help you plan the right next step."
        primary={detail.primary}
        subject={`${detail.primary}: ${product.name}`}
        secondary={{ label: 'All Solutions', to: '/solutions' }}
      />
    </>
  );
}
