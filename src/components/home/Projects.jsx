import { projects } from '../../content/home.js';
import { Container, HeadRow } from '../ui.jsx';

export default function Projects() {
  return (
    <Container as="section" id="projects" className="section section--lg section--tight-bottom stack stack--36">
      <HeadRow
        eyebrow="TRANSFORMATIVE PROJECTS"
        title="We finance the projects that change a whole value chain."
        intro="Anchor investments that modernise how Africa's food is grown, stored, processed and traded."
      />
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.title} className="project-card" style={{ backgroundColor: p.fallback }}>
            <img
              src={p.image}
              alt=""
              loading="lazy"
              className="project-card__image"
              style={{ objectPosition: p.position }}
            />
            <div aria-hidden="true" className="project-card__shade" />
            <div className="project-card__body">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
