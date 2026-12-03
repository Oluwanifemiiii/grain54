import { investmentFocus } from '../../content/programme.js';
import { Container, Pill, SectionHeading } from '../ui.jsx';

export default function InvestmentFocus() {
  return (
    <Container as="section" className="section split split--focus">
      <div className="split__text">
        <SectionHeading
          eyebrow="INVESTMENT FOCUS"
          title="Established enterprises with the scale to transform value chains."
        />
        <p className="body-lg">
          Profitable agro-industrial businesses with proven markets and investment-ready expansion
          plans. Priority goes to value chains that earn or save foreign exchange.
        </p>
      </div>
      <div className="pill-cloud">
        {investmentFocus.map((item) => (
          <Pill key={item.label} variant={item.priority ? 'navy' : 'tint'}>
            {item.label}
          </Pill>
        ))}
      </div>
    </Container>
  );
}
