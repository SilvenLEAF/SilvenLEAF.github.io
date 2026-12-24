import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay, Keyboard } from 'swiper/modules';
import 'swiper/css';
import '../../styles/Slider.scss';
import sliderImages from './SliderImages';

const projectTitles: Record<string, string> = {
  DomainChecker: 'Domain Checker',
  YTDownloader: 'YouTube Downloader',
  URLShortener: 'URL Shortener',
  MyMovieList: 'My Movie List',
  GamifyHouseWorks: 'Gamify House Works',
  MusicAPP: 'Music App',
  JobSearchAPP: 'Job Search App',
  LingHun: 'LingHun',
  ToDoAPP: 'To-Do App',
};

function Slider() {
  const container = useRef<HTMLDivElement>(null);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!media) return;
    const update = () => setReducedMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (playing && visible && pageVisible && !reducedMotion) swiper.autoplay.start();
    else swiper.autoplay.stop();
    return () => { if (!swiper.destroyed) swiper.autoplay.stop(); };
  }, [swiper, playing, visible, pageVisible, reducedMotion]);

  return (
    <div className="project-showcase" ref={container} role="region" aria-label="Selected projects carousel">
      <div className="project-showcase-stage">
        <Swiper
          modules={[A11y, Autoplay, Keyboard]}
          className="project-showcase-swiper"
          spaceBetween={14}
          slidesPerView={1.12}
          centeredSlides
          loop
          speed={reducedMotion ? 0 : 750}
          autoplay={{ enabled: false, delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{ enabled: true, slideLabelMessage: '{{index}} of {{slidesLength}}' }}
          onSwiper={setSwiper}
          onSlideChange={instance => setActiveIndex(instance.realIndex)}
        >
          {sliderImages.map((item, index) => (
            <SwiperSlide key={item.name}>
              <a className="showcase-card" href={item.link} aria-label={`View ${projectTitles[item.name] || item.name} project`}>
                <div className="showcase-card-copy">
                  <span className="showcase-card-eyebrow"><span aria-hidden="true">✦</span> FEATURED PROJECT</span>
                  <span className="showcase-card-title">{projectTitles[item.name] || item.name}</span>
                  <span className="showcase-card-link">Explore project <span aria-hidden="true">↗</span></span>
                </div>
                <div className="showcase-card-art" aria-hidden="true">
                  <span className="showcase-orbit" />
                  <span className="showcase-star">✳</span>
                  <img src={item.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" width="400" height="720" />
                </div>
                <span className="showcase-card-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="showcase-controls">
        <span className="showcase-count"><strong>{String(activeIndex + 1).padStart(2, '0')}</strong><span> / {String(sliderImages.length).padStart(2, '0')}</span></span>
        <div className="showcase-dots" aria-label="Choose a project">{sliderImages.map((item, index) => <button key={item.name} type="button" className={`showcase-dot${activeIndex === index ? ' is-active' : ''}`} aria-label={`Show ${projectTitles[item.name] || item.name}`} aria-current={activeIndex === index ? 'true' : undefined} onClick={() => swiper?.slideToLoop(index)} />)}</div>
        <div className="showcase-buttons">
          {!reducedMotion && <button type="button" className="showcase-control showcase-play" aria-label={playing ? 'Pause carousel' : 'Play carousel'} aria-pressed={!playing} onClick={() => setPlaying(value => !value)}>{playing ? 'Ⅱ' : '▶'}</button>}
          <button type="button" className="showcase-control" aria-label="Previous project" onClick={() => swiper?.slidePrev()}>←</button>
          <button type="button" className="showcase-control showcase-next" aria-label="Next project" onClick={() => swiper?.slideNext()}>→</button>
        </div>
      </div>
    </div>
  );
}

export default Slider;
