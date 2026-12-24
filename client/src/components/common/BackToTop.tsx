import { useEffect, useState } from 'react';
import '../../styles/BackToTop.scss';

type Props = { aboveMobileNav?: boolean };

export default function BackToTop({ aboveMobileNav = false }: Props) {
  const [visible, setVisible] = useState(() => window.scrollY > 300);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  if (!visible) return null;

  function scrollToTop() {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  return (
    <button type="button" className={`back-to-top${aboveMobileNav ? ' back-to-top--above-nav' : ''}`} aria-label="Back to top" onClick={scrollToTop}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span className="back-to-top-spark" aria-hidden="true">✦</span>
    </button>
  );
}
