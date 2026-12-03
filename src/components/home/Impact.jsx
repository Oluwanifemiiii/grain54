import { impacts } from '../../content/home.js';
import { siteLinks } from '../../content/site.js';
import { ArrowLink, Container, SectionHeading } from '../ui.jsx';

export default function Impact() {
  return (
    <section id="impact" className="band band--mist">
      <Container className="section impact">
        <div className="split__text impact__text">
          <SectionHeading
            eyebrow="ECONOMIC & SOCIAL IMPACT"
            title="Commercial strength. Lasting social impact."
          />
          <p className="body-lg">
            We support agribusinesses and strategic projects that create jobs, strengthen
            agricultural value chains, expand economic opportunities and improve livelihoods across
            the communities and markets they serve.
          </p>
          <ArrowLink href={siteLinks.esg}>Our ESG commitments →</ArrowLink>
        </div>
        <ul className="impact-grid">
          {impacts.map((item) => (
            <li key={item.title} className="impact-card">
              <span className="impact-card__sdgs">
                {item.sdgs.map((n, i) => (
                  <span key={n}>
                    {i > 0 && <span className="impact-card__dot"> • </span>}
                    SDG {n}
                  </span>
                ))}
              </span>
              <span className="impact-card__title">{item.title}</span>
              <span className="impact-card__text">{item.text}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
