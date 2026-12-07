import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import HomeHero from '../components/home/HomeHero.jsx';
import Capabilities from '../components/home/Capabilities.jsx';
import Opportunity from '../components/home/Opportunity.jsx';
import Projects from '../components/home/Projects.jsx';
import HowWeWork from '../components/home/HowWeWork.jsx';
import Impact from '../components/home/Impact.jsx';
import Esg from '../components/home/Esg.jsx';
import About from '../components/home/About.jsx';
import PartnerCta from '../components/home/PartnerCta.jsx';
import Contact from '../components/home/Contact.jsx';
import { seo } from '../content/seo.js';
import usePageTitle from './usePageTitle.js';

export default function HomePage() {
  usePageTitle(seo.home.title);
  return (
    <div className="page page--home">
      <Header showProgress />
      <main>
        <HomeHero />
        <Capabilities />
        <Opportunity />
        <Projects />
        <HowWeWork />
        <Impact />
        <Esg />
        <About />
        <PartnerCta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
