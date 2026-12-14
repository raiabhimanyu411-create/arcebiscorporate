import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Solutions from './pages/Solutions.jsx';
import ProductPage from './pages/ProductPage.jsx';
import NotFound from './pages/NotFound.jsx';
import { useReveal } from './reveal.js';
import SectionLink, { scrollToSection } from './components/SectionLink.jsx';
import { PRODUCTS } from './data.js';

const TITLES = {
  '/': 'ACREBIS | We Make it COUNT.',
  '/solutions': 'Solutions | ACREBIS',
};

// On a new page: start at the top, then glide to the section a link asked for.
// Sections travel in navigation state, so the URL never carries "#section".
function ScrollManager() {
  const { pathname, state } = useLocation();
  const section = state?.section;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!section) return undefined;
    const t = setTimeout(() => scrollToSection(section), 80);
    return () => clearTimeout(t);
  }, [pathname, section]);

  useEffect(() => {
    const product = PRODUCTS.find((p) => pathname === `/solutions/${p.id}`);
    document.title = product
      ? `${product.name} | ${product.category} | ACREBIS`
      : TITLES[pathname] || 'ACREBIS';
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  useReveal([pathname]);

  return (
    <div className="acrebis">
      <SectionLink section="main" className="skip-link">Skip to content</SectionLink>
      <ScrollManager />
      <Header />
      <main id="main" key={pathname} className="page-enter" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/:id" element={<ProductPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
