import { useEffect, useRef, useState } from 'react';
import heroVideo from '../../assets/home-hero.mp4';
import heroPoster from '../../assets/home-hero-poster.jpg';
import { siteLinks } from '../../content/site.js';
import { Button, Container, PlayIcon } from '../ui.jsx';

function PauseIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </svg>
  );
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function HomeHero() {
  const videoRef = useRef(null);
  const bgRef = useRef(null);
  const [paused, setPaused] = useState(prefersReducedMotion);

  // Play/pause the background film.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (paused) v.pause();
    else v.play()?.catch(() => setPaused(true));
  }, [paused]);

  // Gentle parallax on the background, skipped for reduced motion.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, 1200);
      if (bgRef.current) bgRef.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" aria-label="Grain54 film" className="hero hero--home">
      <div ref={bgRef} className="hero__parallax">
        <video
          ref={videoRef}
          className="hero__image hero__video"
          src={heroVideo}
          poster={heroPoster}
          autoPlay={!paused}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>
      <div aria-hidden="true" className="hero__shade hero__shade--up" />
      <div aria-hidden="true" className="hero__shade hero__shade--side-soft" />

      <Container className="hero__content hero__content--home">
        <h1 className="hero__title hero__title--home">
          Financing the Future of <span>African Agriculture.</span>
        </h1>
        <p className="hero__lede hero__lede--narrow">
          Mobilising institutional capital for the agribusinesses and projects transforming
          Africa&rsquo;s food systems.
        </p>
        <div className="btn-row">
          <Button href="#opportunity">Explore Grain54</Button>
          <Button href={siteLinks.programme} variant="light">
            Discover the Africa Agribusiness Bond
          </Button>
        </div>
      </Container>

      <button
        type="button"
        className="hero__pause"
        aria-label={paused ? 'Play background video' : 'Pause background video'}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? <PlayIcon size={14} /> : <PauseIcon />}
      </button>
    </section>
  );
}
