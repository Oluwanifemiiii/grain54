import { Container, Eyebrow } from '../ui.jsx';

export default function About() {
  return (
    <section id="about" className="band band--mist">
      <Container className="section about">
        <div className="about__intro">
          <Eyebrow>ABOUT GRAIN54</Eyebrow>
          <h2 className="h3-display">
            A pan-African investment platform powering agricultural transformation.
          </h2>
          <p className="card__text">
            Incorporated in Luxembourg and operating across Africa, Grain54 mobilises institutional
            capital for growing agribusinesses and strategic agricultural projects through
            partnerships with governments, banks and investors.
          </p>
        </div>
        <div className="statement statement--navy">
          <Eyebrow tone="peach">MISSION</Eyebrow>
          <p>
            To mobilise long-term institutional capital to scale agribusinesses, finance strategic
            projects and accelerate Africa&rsquo;s agricultural transformation.
          </p>
        </div>
        <div className="statement statement--blush">
          <Eyebrow tone="rust">VISION</Eyebrow>
          <p>
            A prosperous African agricultural economy powered by thriving businesses,
            transformative investments and access to capital, expertise and global markets.
          </p>
        </div>
      </Container>
    </section>
  );
}
