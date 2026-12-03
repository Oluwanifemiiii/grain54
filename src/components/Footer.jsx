import logo from '../assets/grain54-logo.png';
import { footerColumns, legalNav, socialLinks } from '../content/site.js';
import { Container, SmartLink } from './ui.jsx';

const SOCIAL_ICONS = {
  facebook: (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 8V6.5c0-.8.3-1.2 1.3-1.2H17V2.2C16.6 2.1 15.5 2 14.3 2 11.6 2 10 3.6 10 6.4V8H7v3.4h3V22h4V11.4h3l.5-3.4z" />
    </svg>
  ),
  linkedin: (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.5 9h3.6v11.5H3.5zM5.3 3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM9.4 9h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3H17v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4z" />
    </svg>
  ),
  youtube: (
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9.2l5 2.8-5 2.8z" fill="currentColor" />
    </svg>
  ),
  x: (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-5.9 6.6H1.4l7.7-8.8L1 2.5h6.8l4.7 6zm-1.2 17h1.8L6.8 4.3H4.9z" />
    </svg>
  ),
};

function LinkGroup({ heading, links }) {
  return (
    <div className="footer-group">
      <SmartLink href={heading.href} className="footer-group__heading">
        {heading.label}
      </SmartLink>
      {links.map((l) => (
        <SmartLink key={l.label} href={l.href}>
          {l.label}
        </SmartLink>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand">
          <img src={logo} alt="Grain54" width="150" height="32" />
          <span>Financing the Future of African Agriculture.</span>
        </div>

        <div className="site-footer__cols">
          {footerColumns.map((groups, i) => (
            <div key={i} className="site-footer__col">
              {groups.map((g) => (
                <LinkGroup key={g.heading.label} {...g} />
              ))}
            </div>
          ))}
          <div className="site-footer__col">
            <div className="footer-group">
              <span className="footer-group__title">Follow us</span>
              <div className="social">
                {socialLinks.map((s) => (
                  <a key={s.network} href={s.href} aria-label={s.label}>
                    {SOCIAL_ICONS[s.network]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__legal">
          <nav aria-label="Legal" className="legal-nav">
            {legalNav.map((l) => (
              <SmartLink key={l.label} href={l.href}>
                {l.label}
              </SmartLink>
            ))}
          </nav>
          <p>
            For information only. Nothing on this website is an offer or solicitation to buy or
            sell securities. © 2026 Grain54 S.à r.l. · 26 rue Goethe, L-1637 Luxembourg, Grand
            Duchy of Luxembourg.
          </p>
        </div>
      </Container>
    </footer>
  );
}
