import { esgPillars, sdgGoals } from '../../content/home.js';
import { Container, HeadRow } from '../ui.jsx';

export default function Esg() {
  return (
    <section id="esg" className="band band--ruled">
      <Container className="section stack stack--40">
        <HeadRow
          eyebrow="ESG COMMITMENTS"
          title="Responsible by design."
          intro="Our investment approach integrates environmental, social and governance considerations into project selection, financing structures and ongoing investment oversight."
        />
        <div className="card-grid">
          {esgPillars.map((p) => (
            <div key={p.label} className="card">
              <span className="eyebrow eyebrow--clay">{p.label}</span>
              <p className="card__lead">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="sdgs">
          <span className="sdgs__title">Aligned with the UN Sustainable Development Goals</span>
          <ul aria-label="Sustainable Development Goals Grain54 contributes to" className="sdgs__grid">
            {sdgGoals.map((g) => (
              <li key={g.n} className="sdg" style={{ background: g.color }}>
                <span className="sdg__num">{g.n}</span>
                <span className="sdg__name">{g.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
