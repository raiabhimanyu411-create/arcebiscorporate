import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import Wordmark from './Wordmark.jsx';
import SectionLink from './SectionLink.jsx';
import { NAV, VERTICALS, PRODUCTS } from '../data.js';

function MegaMenu({ onNavigate }) {
  return (
    <div className="mega" role="region" aria-label="Solutions menu">
      <div className="mega__inner">
        {VERTICALS.map((v) => (
          <div className="mega__col" key={v.id}>
            <p className="mega__heading">
              <Icon name={v.icon} size={20} /> {v.title}
            </p>
            <ul>
              {PRODUCTS.filter((p) => p.vertical === v.id).map((p) => (
                <li key={p.id}>
                  <Link to={`/solutions/${p.id}`} className="mega__link" onClick={onNavigate}>
                    <span className="mega__name">
                      <Wordmark name={p.name} />
                    </span>
                    <span className="mega__desc">{p.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mega__aside">
          <p className="mega__aside-title">Not sure where to start?</p>
          <p>Tell us what you need to verify and we will point you to the right solution.</p>
          <SectionLink to="/" section="finder" className="link-arrow" onClick={onNavigate}>
            Use the solution finder <Icon name="arrow" size={18} strokeWidth={2} />
          </SectionLink>
          <Link to="/solutions" className="link-arrow link-arrow--muted" onClick={onNavigate}>
            View all solutions <Icon name="arrow" size={18} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && (setMegaOpen(false), setOpen(false));
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => {
    setOpen(false);
    setMegaOpen(false);
  };

  const isActive = (to) => to === '/solutions' && pathname.startsWith('/solutions');

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label="ACREBIS home" onClick={close}>
          ACREBIS
        </Link>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Primary">
          <ul className="nav__list">
            {NAV.map((item) =>
              item.hasMenu ? (
                <li
                  key={item.label}
                  className={`nav__item--menu ${megaOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    to={item.to}
                    className={`nav__link ${isActive(item.to) ? 'is-active' : ''}`}
                    aria-expanded={megaOpen}
                    onClick={close}
                    onFocus={() => setMegaOpen(true)}
                  >
                    {item.label}
                    <Icon name="chevron" size={16} strokeWidth={2} className="nav__chevron" />
                  </Link>
                  <MegaMenu onNavigate={close} />
                  <ul className="nav__sub">
                    {PRODUCTS.map((p) => (
                      <li key={p.id}>
                        <Link to={`/solutions/${p.id}`} onClick={close}>
                          <Wordmark name={p.name} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label} onFocus={() => setMegaOpen(false)}>
                  <SectionLink to={item.to} section={item.section} className="nav__link" onClick={close}>
                    {item.label}
                  </SectionLink>
                </li>
              )
            )}
          </ul>
          <SectionLink section="contact" className="btn btn--primary nav__cta-mobile" onClick={close}>
            Contact Us
          </SectionLink>
        </nav>

        <SectionLink section="contact" className="btn btn--primary btn--sm header__cta">
          Contact Us
        </SectionLink>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} strokeWidth={2} />
        </button>
      </div>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
