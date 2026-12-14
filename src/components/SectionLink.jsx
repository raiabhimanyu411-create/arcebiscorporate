import { Link, useLocation, useNavigate } from 'react-router-dom';

// Scrolls smoothly to a section by its id. "top" scrolls to the top of the page.
export function scrollToSection(section, smooth = true) {
  const behavior = smooth ? 'smooth' : 'instant';
  if (!section || section === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(section);
  if (el) {
    el.scrollIntoView({ behavior });
    if (section === 'main') el.focus({ preventScroll: true });
  }
}

// A link to a section of a page that never puts "#section" in the URL.
// Same page: scrolls in place. Other page: navigates there, then scrolls.
export default function SectionLink({ to, section, onClick, children, ...rest }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const target = to ?? pathname;

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (target === pathname) {
      scrollToSection(section);
    } else {
      navigate(target, { state: { section } });
    }
  };

  return (
    <Link to={target} state={{ section }} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
