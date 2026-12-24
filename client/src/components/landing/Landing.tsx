import { useRef, useState, type CSSProperties, type PointerEvent, type KeyboardEvent } from 'react';
import { revealJourney } from '../roadmap/visibility';
import '../../styles/Landing.scss';

function Landing() {
  const [burst, setBurst] = useState(0);
  const [badgeSpark, setBadgeSpark] = useState(0);
  const dreamBadge = useRef<HTMLButtonElement>(null);
  const dragStart = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const [starOffset, setStarOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [keyboardSelected, setKeyboardSelected] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  function handleLogoClick() {
    setBurst(value => value + 1);
  }

  function startStarDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    dragStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDragging(true);
  }

  function moveStar(event: PointerEvent<HTMLButtonElement>) {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    setStarOffset({ x: event.clientX - start.x, y: event.clientY - start.y });
  }

  function finishStarDrag(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const target = dreamBadge.current?.getBoundingClientRect();
    if (!cancelled && target && event.clientX >= target.left && event.clientX <= target.right && event.clientY >= target.top && event.clientY <= target.bottom) {
      revealJourney();
      setAnnouncement('My Dream is now available in the navigation for five seconds.');
    }
    dragStart.current = null;
    setDragging(false);
    setStarOffset({ x: 0, y: 0 });
  }

  function selectStarWithKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    setKeyboardSelected(true);
    setAnnouncement('Star selected. Press Enter on Dream. Build. Repeat. to reveal My Dream.');
    dreamBadge.current?.focus();
  }

  function handleBadgeKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!keyboardSelected) return;
    if (event.key === 'Escape') { setKeyboardSelected(false); setAnnouncement('Star selection cancelled.'); }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      revealJourney();
      setKeyboardSelected(false);
      setAnnouncement('My Dream is now available in the navigation for five seconds.');
    }
  }

  return (
    <section id="myLanding" className="scrollspy" aria-label="Introduction">
      <div id="myLandingTitleHolder">
        <div className="hero-introduction">
          <p className="hero-eyebrow"><span aria-hidden="true">✦</span> Hello, I'm SilvenLEAF</p>
          <p className="hero-real-name">Manash Sarma</p>
        </div>
        <h1>Turning dreams <span>into reality.</span></h1>
        <p className="hero-description">Staff Software Engineer @X0PA AI, building thoughtful digital experiences and powerful backend systems.</p>
        <div className="hero-actions">
          <a href="#myProjects" className="hero-button hero-button-primary">Explore my work <span aria-hidden="true">↗</span></a>
          <a href="#myContact" className="hero-button hero-button-secondary hide-on-small-only">Get in touch <span aria-hidden="true">→</span></a>
          <a href="#myMobileContact" className="hero-button hero-button-secondary hide-on-med-and-up">Get in touch <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-note"><span className="hero-note-dot" /> Building with curiosity, one idea at a time.</div>
      </div>
      <div className="hero-art">
        <div className="hero-art-orbit hero-art-orbit-one" aria-hidden="true" />
        <div className="hero-art-orbit hero-art-orbit-two" aria-hidden="true" />
        <div className="hero-logo-float">
          <button id="myLandingIcon" type="button" aria-label="Play the logo animation" onClick={handleLogoClick} />
        </div>
        {burst > 0 && <div key={burst} className="hero-burst" aria-hidden="true">
          <span className="hero-burst-ring" />
          <span className="hero-burst-ring hero-burst-ring-delayed" />
          {Array.from({ length: 12 }, (_, index) => <span key={index} className="hero-burst-ray" style={{ '--ray-index': index } as CSSProperties}><span>✦</span></span>)}
        </div>}
        <button ref={dreamBadge} type="button" className="hero-art-label" onKeyDown={handleBadgeKeyDown} onBlur={() => setKeyboardSelected(false)} onClick={() => setBadgeSpark(value => value + 1)}>
          <span className="hero-label-content"><span aria-hidden="true">✦</span> Dream. Build. Repeat.</span>
          {badgeSpark > 0 && <span key={badgeSpark} className="hero-label-shimmer" aria-hidden="true" />}
        </button>
        <button type="button" className={`hero-art-sparkle${dragging ? ' is-dragging' : ''}`} style={{ translate: `${starOffset.x}px ${starOffset.y}px` }} aria-label="Move star to Dream. Build. Repeat. to reveal My Dream" onPointerDown={startStarDrag} onPointerMove={moveStar} onPointerUp={event => finishStarDrag(event)} onPointerCancel={event => finishStarDrag(event, true)} onKeyDown={selectStarWithKeyboard}>✳</button>
        <span className="hero-accessibility-message" role="status">{announcement}</span>
      </div>
      <a className="hero-scroll" href="#mySkills"><span>SCROLL TO EXPLORE</span><span aria-hidden="true">↓</span></a>
    </section>
  );
}

export default Landing;
