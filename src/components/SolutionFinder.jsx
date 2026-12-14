import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Wordmark from './Wordmark.jsx';
import SectionHeading from './SectionHeading.jsx';
import { FINDER, PRODUCTS } from '../data.js';
import { reveal } from '../reveal.js';

// Section 04 — Help customers choose: an interactive solution finder
export default function SolutionFinder() {
  const [selected, setSelected] = useState(3);
  const choice = FINDER[selected];
  const product = PRODUCTS.find((p) => p.id === choice.product);

  return (
    <section className="section finder" id="finder" aria-labelledby="finder-title">
      <div className="container">
        <SectionHeading
          id="finder-title"
          eyebrow="Help me choose"
          title="Which Solution Is Right"
          accent="for Your Business?"
          intro="Start with the problem you need to solve. We'll point you to the right solution."
        />

        <div className="finder__layout" {...reveal(1)}>
          <fieldset className="finder__options">
            <legend className="sr-only">Choose your requirement</legend>
            {FINDER.map((item, i) => (
              <label
                key={item.product}
                className={`finder__option ${i === selected ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="finder"
                  value={item.product}
                  checked={i === selected}
                  onChange={() => setSelected(i)}
                />
                <span className="finder__radio" aria-hidden="true" />
                <span className="finder__option-text">
                  <strong>{item.short}</strong>
                  <span>{item.need}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <div className="finder__result">
            <img
              key={product.image}
              src={selected === 3 ? '/images/finder.jpg' : product.image}
              alt={product.imageAlt}
              className="finder__img"
              loading="lazy"
            />
            <div className="finder__card" aria-live="polite" key={selected}>
              <p className="finder__label">Recommended solution</p>
              <h3 className="finder__name">
                <Wordmark name={product.name} />
              </h3>
              <p className="finder__category">{product.category}</p>
              <p className="finder__summary">{choice.summary}</p>
              <Link to={`/solutions/${product.id}`} className="btn btn--primary btn--sm">
                {product.primary} <Icon name="arrow" size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
