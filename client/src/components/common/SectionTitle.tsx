import { useEffect, useRef, useState, type CSSProperties } from 'react';

type SectionTitleProps = { children: string };

export default function SectionTitle({ children }: SectionTitleProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title || !('IntersectionObserver' in window) || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      setEntered(entry.isIntersecting);
    }, { threshold: 0.3 });
    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={titleRef} className={`myHomeSectionTitle${entered ? ' is-visible' : ''}`} aria-label={children}>
      <span aria-hidden="true">
        {Array.from(children).map((character, index) => (
          <span key={index} className="section-title-letter" style={{ '--letter-index': index } as CSSProperties}>
            {character === ' ' ? '\u00a0' : character}
          </span>
        ))}
      </span>
    </h2>
  );
}
