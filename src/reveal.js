import { useEffect } from 'react';

// Spread onto any element to fade it in when it scrolls into view.
// `i` staggers siblings; `variant` is 'up' (default), 'left', 'right' or 'zoom'.
export const reveal = (i = 0, variant = 'up') => ({
  'data-reveal': variant,
  style: { '--d': `${i * 90}ms` },
});

// Watches every [data-reveal] element on the current page.
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
