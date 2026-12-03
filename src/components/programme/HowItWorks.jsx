import { steps } from '../../content/programme.js';
import { Container, SectionHeading } from '../ui.jsx';

export default function HowItWorks() {
  return (
    <section id="how" className="band band--navy">
      <Container className="section stack stack--48">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          tone="peach"
          title="Global capital in. Local delivery out."
          center
        />
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step__num">{i + 1}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="steps__footnote">
          <b>Repayments return</b> through a documented waterfall, with monitoring and reporting
          throughout.
        </p>
      </Container>
    </section>
  );
}
