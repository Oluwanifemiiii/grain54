import { capitalPartners, glanceFacts } from '../../content/programme.js';
import { Container, Note, SectionHeading } from '../ui.jsx';

export default function AtAGlance() {
  return (
    <section id="glance" className="band band--tint">
      <Container className="section stack stack--32">
        <SectionHeading eyebrow="AT A GLANCE" title="Programme overview." />

        <dl className="fact-grid">
          {glanceFacts.map((fact) => (
            <div key={fact.term} className="fact">
              <dt className="label">{fact.term}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="partner-chips">
          <span className="label partner-chips__label">CAPITAL PARTNERS</span>
          {capitalPartners.map((p) => (
            <span key={p} className="pill pill--white pill--sm">
              {p}
            </span>
          ))}
        </div>

        <Note>All parameters indicative and subject to final structuring, approvals and documentation.</Note>
      </Container>
    </section>
  );
}
