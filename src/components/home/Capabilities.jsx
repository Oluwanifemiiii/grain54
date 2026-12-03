import { capabilities } from '../../content/home.js';
import { Container } from '../ui.jsx';

export default function Capabilities() {
  return (
    <section aria-label="What Grain54 brings" className="band band--tint">
      <Container as="ul" className="capabilities">
        {capabilities.map((c) => (
          <li key={c.label} className="capability">
            <svg
              aria-hidden="true"
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {c.circle && <circle cx="12" cy="12" r="9" />}
              {c.icon.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
            <span>{c.label}</span>
          </li>
        ))}
      </Container>
    </section>
  );
}
