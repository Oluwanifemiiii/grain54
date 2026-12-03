import { Container, SectionHeading } from '../ui.jsx';

export default function Opportunity() {
  return (
    <>
      <Container as="section" id="opportunity" className="section section--lg opportunity">
        <div className="opportunity__heading">
          <SectionHeading
            eyebrow="THE STRATEGIC OPPORTUNITY"
            title="Africa has the potential. Its agribusinesses have the ambition. Now is the time to unlock the capital."
          />
        </div>
        <div className="opportunity__body">
          <p className="body-lg">
            Across Africa, growing agribusinesses are expanding production, strengthening value
            chains and creating opportunities for regional and global trade.
          </p>
          <p className="body-lg">
            With rising demand and expanding markets, the foundations for agricultural growth are
            taking shape.{' '}
            <b>Grain54 exists to mobilise the long-term capital needed to unlock this potential.</b>
          </p>
        </div>
      </Container>

      <section className="band band--navy">
        <Container className="mandate">
          <SectionHeading
            eyebrow="OUR MANDATE"
            tone="peach"
            title="Mobilise capital. Industrialise value chains. Expand trade."
            center
          />
        </Container>
      </section>
    </>
  );
}
