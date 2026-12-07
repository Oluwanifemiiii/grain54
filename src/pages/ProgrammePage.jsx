import Header, { SubNav } from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../components/programme/Hero.jsx';
import Overview from '../components/programme/Overview.jsx';
import AtAGlance from '../components/programme/AtAGlance.jsx';
import InvestmentFocus from '../components/programme/InvestmentFocus.jsx';
import HowItWorks from '../components/programme/HowItWorks.jsx';
import Governance from '../components/programme/Governance.jsx';
import Partners from '../components/programme/Partners.jsx';
import { programmeNav } from '../content/programme.js';
import { seo } from '../content/seo.js';
import usePageTitle from './usePageTitle.js';

export default function ProgrammePage() {
  usePageTitle(seo.programme.title);
  return (
    <div className="page page--programme">
      <Header
        current="programmes"
        subnav={<SubNav title="Africa Agribusiness Bond" items={programmeNav} />}
      />
      <main>
        <Hero />
        <Overview
          youtubeId="ACWixWZWFfg"
          title="Africa Agribusiness Bond | Overview"
          duration="2:32"
        />
        <AtAGlance />
        <InvestmentFocus />
        <HowItWorks />
        <Governance />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}
