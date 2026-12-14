import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionLink from './SectionLink.jsx';
import { PRODUCTS, INDUSTRIES, CONTACT_EMAIL } from '../data.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="logo">ACREBIS</Link>
            <p className="footer__tagline">
              We Make it <span className="accent">COUNT.</span>
            </p>
            <p className="footer__about">
              Enterprise software and professional services for inventory verification,
              asset verification and retail business execution.
            </p>
            <a className="footer__email" href={`mailto:${CONTACT_EMAIL}`}>
              <Icon name="mail" size={20} /> {CONTACT_EMAIL}
            </a>
          </div>

          <nav className="footer__col" aria-label="Solutions">
            <h3>Solutions</h3>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link to={`/solutions/${p.id}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Industries">
            <h3>Industries</h3>
            <ul>
              {INDUSTRIES.slice(0, 6).map((i) => (
                <li key={i.name}>
                  <SectionLink to="/" section="industries">{i.short}</SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Company">
            <h3>Company</h3>
            <ul>
              <li><SectionLink to="/" section="why-acrebis">About ACREBIS</SectionLink></li>
              <li><SectionLink to="/" section="approach">Our approach</SectionLink></li>
              <li><SectionLink to="/" section="technology">Technology</SectionLink></li>
              <li><SectionLink to="/" section="finder">Solution finder</SectionLink></li>
              <li><Link to="/solutions">All solutions</Link></li>
              <li><SectionLink section="contact">Contact</SectionLink></li>
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>© {year} ACREBIS. Founded in Singapore.</p>
          <ul>
            <li><SectionLink section="top">Privacy</SectionLink></li>
            <li><SectionLink section="top">Terms</SectionLink></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
