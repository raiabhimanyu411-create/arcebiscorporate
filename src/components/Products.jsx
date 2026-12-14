import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionLink from './SectionLink.jsx';
import Wordmark from './Wordmark.jsx';
import SectionHeading from './SectionHeading.jsx';
import { PRODUCTS } from '../data.js';
import { reveal } from '../reveal.js';

export function ProductCard({ product, index = 0 }) {
  return (
    <article
      className={`product ${product.wide ? 'product--wide' : ''}`}
      {...reveal(index)}
    >
      <Link to={`/solutions/${product.id}`} className="product__media" tabIndex={-1} aria-hidden="true">
        <img src={product.image} alt="" loading="lazy" />
      </Link>
      <div className="product__body">
        <h3 className="product__name">
          <Link to={`/solutions/${product.id}`}>
            <Wordmark name={product.name} />
          </Link>
        </h3>
        <p className="product__category">{product.category}</p>
        <p className="product__desc">{product.description}</p>
        <div className="product__links">
          <Link to={`/solutions/${product.id}`} className="link-arrow">
            {product.primary} <Icon name="arrow" size={18} strokeWidth={2} />
          </Link>
          <SectionLink to={`/solutions/${product.id}`} section="contact" className="link-arrow link-arrow--muted">
            {product.secondary} <Icon name="arrow" size={18} strokeWidth={2} />
          </SectionLink>
        </div>
      </div>
    </article>
  );
}

// Section 03 — Products and services: three inventory cards, then two wider cards
export default function Products() {
  const inventory = PRODUCTS.filter((p) => !p.wide);
  const wide = PRODUCTS.filter((p) => p.wide);

  return (
    <section className="section section-light" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeading
          id="solutions-title"
          eyebrow="Our products and services"
          title="Five Specialised Solutions."
          accent="One Connected Purpose."
          intro="From full-service stocktakes to self-service software, each solution is built to verify what is physically there and turn it into reliable action."
        />

        <div className="products__grid products__grid--three">
          {inventory.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        <div className="products__grid products__grid--two">
          {wide.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
