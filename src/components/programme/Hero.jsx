import heroImage from '../../assets/hero-field.jpg';
import { Button, Container, Eyebrow, PlayIcon } from '../ui.jsx';

export default function Hero() {
  return (
    <section aria-label="Africa Agribusiness Bond" className="hero">
      <img src={heroImage} alt="" className="hero__image" />
      <div aria-hidden="true" className="hero__shade hero__shade--up" />
      <div aria-hidden="true" className="hero__shade hero__shade--side" />
      <Container className="hero__content">
        <Eyebrow tone="peach">GRAIN54 FLAGSHIP PROGRAMME</Eyebrow>
        <h1 className="hero__title">
          Africa Agribusiness <span>Bond.</span>
        </h1>
        <p className="hero__lede">
          A pan-African programme mobilising institutional capital for agribusiness growth and
          strategic projects, deployed through partner banks.
        </p>
        <div className="btn-row">
          <Button href="#film" icon={<PlayIcon />}>
            Watch the overview
          </Button>
          <Button href="#partners" variant="light">
            Partner with the programme
          </Button>
        </div>
      </Container>
    </section>
  );
}
