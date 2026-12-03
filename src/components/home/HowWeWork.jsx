import flagshipImg from '../../assets/flagship.jpg';
import { workSteps } from '../../content/home.js';
import { siteLinks } from '../../content/site.js';
import { ArrowLink, Button, Container, Eyebrow, HeadRow } from '../ui.jsx';

export default function HowWeWork() {
  return (
    <>
      <Container as="section" id="solutions" className="section section--tight-bottom stack stack--40">
        <HeadRow
          eyebrow="HOW WE WORK"
          title="From opportunity to impact."
          intro="Grain54 works across the full investment journey, bringing governments, banks, investors and agribusinesses together under one institution."
        />
        <ol className="work-steps">
          {workSteps.map((s, i) => (
            <li key={s.title} className="card work-step">
              <span className="work-step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="work-step__title">{s.title}</h3>
              <p className="card__text">{s.text}</p>
            </li>
          ))}
        </ol>
        <ArrowLink href={siteLinks.contact}>Let&rsquo;s discuss how we can work together →</ArrowLink>
      </Container>

      <Container as="section" id="flagship" className="flagship-wrap">
        <div className="flagship">
          <img src={flagshipImg} alt="" loading="lazy" className="flagship__image" />
          <div aria-hidden="true" className="flagship__shade" />
          <div className="flagship__body">
            <Eyebrow tone="peach">OUR FLAGSHIP PROGRAMME</Eyebrow>
            <h2 className="h3-display">Africa Agribusiness Bond</h2>
            <p>
              A pan-African programme mobilising institutional capital for agribusiness growth and
              strategic projects, deployed through partner banks.
            </p>
            <Button href={siteLinks.programme} variant="light" size="md" className="flagship__cta">
              Discover the programme →
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
