import Icon from './Icon.jsx';
import SectionHeading from './SectionHeading.jsx';
import { APPROACH } from '../data.js';
import { reveal } from '../reveal.js';

// Section 05 — The common approach behind all five offerings
export default function Approach() {
  return (
    <section className="section band approach" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <SectionHeading
          id="approach-title"
          eyebrow="Our common approach"
          title="From Physical Reality"
          accent="to Business Action."
          intro="One philosophy connects every ACREBIS offering, whether we count it for you or you count it yourself."
          inverse
        />

        <ol className="approach__steps" {...reveal(0, 'steps')}>
          {APPROACH.map((s, i) => (
            <li className="approach__step" key={s.step} style={{ '--i': i }}>
              <span className="approach__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="approach__icon">
                <Icon name={s.icon} size={40} strokeWidth={1.4} />
              </span>
              <h3 className="approach__title">{s.step}</h3>
              <p className="approach__detail">{s.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
