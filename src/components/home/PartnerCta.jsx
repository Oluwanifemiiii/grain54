import partnerBg from '../../assets/partner-bg.jpg';
import { siteLinks } from '../../content/site.js';
import { Button, Container } from '../ui.jsx';

export default function PartnerCta() {
  return (
    <section
      id="partner"
      aria-label="Partner with Grain54"
      className="partner-cta"
      style={{ backgroundImage: `url(${partnerBg})` }}
    >
      <div aria-hidden="true" className="partner-cta__shade partner-cta__shade--up" />
      <div aria-hidden="true" className="partner-cta__shade partner-cta__shade--side" />
      <Container className="partner-cta__inner">
        <div className="partner-cta__text">
          <h2 className="h2 h2--xl">Partner with Grain54.</h2>
          <p>
            We bring together governments, development finance institutions, banks, investors and
            industry partners to mobilise capital, unlock agribusiness opportunities, strengthen
            Africa&rsquo;s food systems and drive lasting economic impact.
          </p>
        </div>
        <Button href={siteLinks.contact} variant="light" size="xl">
          Start a partnership →
        </Button>
      </Container>
    </section>
  );
}
