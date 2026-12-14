import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { CONTACT_EMAIL } from '../data.js';
import { reveal } from '../reveal.js';

// Section 09 — Closing call to action (reused at the end of every page)
export default function ClosingCta({
  title = "Let's Make Every Count Matter.",
  lead = 'Whether you need to verify inventory, establish asset accountability or improve retail execution, our team can help you identify the right approach.',
  primary = 'Talk to Our Team',
  secondary = { label: 'Explore Our Products', to: '/solutions' },
  subject,
}) {
  const mail = `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

  return (
    <section className="cta band" id="contact" aria-labelledby="cta-title">
      <img src="/images/skyline.jpg" alt="" className="cta__skyline" loading="lazy" />
      <div className="container cta__inner">
        <h2 id="cta-title" className="cta__title" {...reveal()}>
          {title}
        </h2>
        <p className="cta__lead" {...reveal(1)}>
          {lead}
        </p>
        <div className="btn-row" {...reveal(2)}>
          <a href={mail} className="btn btn--primary">
            {primary} <Icon name="arrow" size={20} strokeWidth={2} />
          </a>
          {secondary && (
            <Link to={secondary.to} className="btn btn--secondary">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
