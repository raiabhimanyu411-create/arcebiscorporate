import { reveal } from '../reveal.js';

export default function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  intro,
  inverse = false,
  align = 'left',
}) {
  return (
    <div
      className={`section-heading section-heading--${align} ${inverse ? 'is-inverse' : ''}`}
      {...reveal()}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-title">
        {title} {accent && <span className="accent">{accent}</span>}
      </h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
