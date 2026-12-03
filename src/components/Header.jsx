import { useEffect, useState } from 'react';
import logo from '../assets/grain54-logo.png';
import { mainNav, siteLinks } from '../content/site.js';
import { Button, Container, SmartLink } from './ui.jsx';

function Chevron() {
  return (
    <svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
      <path d="M2 4h8L6 9z" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

/** Thin bar under the header that fills as the page scrolls. */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, window.scrollY / max));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="scroll-progress">
      <div className="scroll-progress__bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

/**
 * Site header. `current` is the id of the active main-nav item, `subnav`
 * renders a sticky bar under the header (used by programme pages) and
 * `showProgress` adds the scroll progress line.
 */
export default function Header({ current, subnav, showProgress = false }) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the viewport grows past the breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className={`masthead${subnav ? ' masthead--with-subnav' : ''}`}>
      <header className="site-header">
        <Container className="site-header__inner">
          <SmartLink href={siteLinks.home} className="site-header__brand">
            <img src={logo} alt="Grain54" width="159" height="34" />
          </SmartLink>

          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} />
          </button>

          <div id="main-nav" className={`site-header__menu${open ? ' is-open' : ''}`}>
            <nav aria-label="Main" className="site-nav">
              {mainNav.map((item) => {
                const isCurrent = item.id === current;
                return (
                  <SmartLink
                    key={item.id}
                    href={item.href}
                    className={`site-nav__link${isCurrent ? ' is-current' : ''}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    {item.hasMenu && <Chevron />}
                  </SmartLink>
                );
              })}
            </nav>
            <Button href={siteLinks.partner} size="sm" className="site-header__cta">
              Partner With Us
            </Button>
          </div>
        </Container>
        {showProgress && <ScrollProgress />}
      </header>
      {subnav}
    </div>
  );
}

/** Sticky programme bar: programme name plus in-page section links. */
export function SubNav({ title, items, label = 'Programme' }) {
  return (
    <section aria-label={`${label} menu`} className="programme-bar">
      <Container className="programme-bar__inner">
        <div className="programme-bar__title">{title}</div>
        <nav aria-label={label} className="programme-bar__nav">
          {items.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </section>
  );
}
