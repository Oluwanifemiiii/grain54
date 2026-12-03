import { coalition } from '../../content/programme.js';
import { siteLinks } from '../../content/site.js';
import { Button, Container, SectionHeading } from '../ui.jsx';

// Spoke end points in the 520×520 viewBox, one per coalition member.
const SPOKES = [
  [260, 60],
  [433, 160],
  [433, 360],
  [260, 460],
  [87, 360],
  [87, 160],
];

function CoalitionDiagram() {
  return (
    <figure className="coalition" aria-label="Programme coalition">
      <svg aria-hidden="true" viewBox="0 0 520 520" className="coalition__lines">
        <circle cx="260" cy="260" r="200" fill="none" stroke="#E6D6C1" strokeWidth="2" />
        <g stroke="#E0CDB5" strokeWidth="2" strokeDasharray="5 6">
          {SPOKES.map(([x, y]) => (
            <line key={`${x}-${y}`} x1="260" y1="260" x2={x} y2={y} />
          ))}
        </g>
      </svg>
      <div className="coalition__hub">Africa Agribusiness Bond</div>
      <ul className="coalition__members">
        {coalition.map((m) => (
          <li key={m.label} className="coalition__member" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
            {m.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="band band--cream">
      <Container className="section split split--partners">
        <div className="split__text split__text--roomy">
          <SectionHeading eyebrow="PROGRAMME PARTNERS" title="A coalition for agricultural finance." />
          <p className="body-lg">
            Governments, development finance institutions, banks, investors and industry partners,
            aligned behind one programme to mobilise capital and unlock agribusiness opportunities
            across Africa.
          </p>
          <Button href={siteLinks.contact} className="split__cta">
            Partner with the programme
          </Button>
        </div>
        <div className="split__visual">
          <CoalitionDiagram />
        </div>
      </Container>
    </section>
  );
}
