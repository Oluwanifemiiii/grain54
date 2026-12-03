import { governancePrinciples } from '../../content/programme.js';
import { Container, HeadRow, Note } from '../ui.jsx';

export default function Governance() {
  return (
    <Container as="section" id="governance" className="section stack stack--32">
      <HeadRow
        eyebrow="GOVERNANCE"
        title="Institutional-grade governance."
        intro="Three principles protect investors, partners and the businesses we finance."
      />

      <div className="card-grid">
        {governancePrinciples.map((p) => (
          <article key={p.title} className="card">
            <h3 className="card__title">{p.title}</h3>
            <p className="card__text">{p.text}</p>
          </article>
        ))}
      </div>

      <Note>Final governance and risk allocation are set by the legal and transaction documentation.</Note>
    </Container>
  );
}
