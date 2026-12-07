import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { Container, SmartLink } from '../components/ui.jsx';
import { siteLinks } from '../content/site.js';
import { seo } from '../content/seo.js';
import usePageTitle from './usePageTitle.js';

const LAST_UPDATED = 'November 2026';

const sections = [
  { id: 'terms', label: 'Terms of use' },
  { id: 'disclosures', label: 'Important disclosures' },
  { id: 'privacy', label: 'Privacy policy' },
];

function Section({ id, number, title, children }) {
  return (
    <section id={id} className="legal__section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="legal__h2">
        {number}. {title}
      </h2>
      {children}
    </section>
  );
}

const ContactLink = () => <SmartLink href={siteLinks.contact}>contact form</SmartLink>;

export default function LegalPage() {
  usePageTitle(seo.legal.title);
  return (
    <div className="page page--legal">
      <Header />
      <main className="legal">
        <div className="legal__intro">
          <Container className="legal__container">
            <h1 className="legal__h1">Legal information</h1>
            <p className="legal__updated">Last updated {LAST_UPDATED}</p>
            <nav aria-label="On this page" className="legal__toc">
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`}>
                  {i + 1}. {s.label}
                </a>
              ))}
            </nav>
          </Container>
        </div>

        <Container className="legal__container legal__body">
          <Section id="terms" number={1} title="Terms of use">
            <h3>About these terms</h3>
            <p>
              This website is operated by <strong>Grain54 S.à r.l.</strong>, a private limited
              liability company (société à responsabilité limitée) incorporated in Luxembourg, with
              its registered office at 26 rue Goethe, L-1637 Luxembourg, Grand Duchy of Luxembourg
              (“Grain54”, “we”, “us”).
            </p>
            <p>
              By accessing or using this website, you agree to these terms of use and to our{' '}
              <a href="#privacy">privacy policy</a> below. If you do not agree, please do not use
              the website.
            </p>

            <h3>Information only</h3>
            <p>
              The content of this website is provided for general information only and may change
              without notice. While we take care to keep it accurate, we give no warranty or
              guarantee as to its accuracy, completeness, timeliness or suitability for any
              purpose. Nothing on this website is investment, legal, tax or other professional
              advice.
            </p>

            <h3>Use at your own risk</h3>
            <p>
              Any use you make of the information on this website is at your own risk. To the
              fullest extent permitted by law, Grain54 accepts no liability for any loss arising
              from use of, or reliance on, this website or its content.
            </p>

            <h3>Intellectual property</h3>
            <p>
              The content, design, layout, graphics, logos and trade marks on this website are
              owned by or licensed to Grain54. You may view and print pages for your own personal,
              non-commercial use. Any other reproduction requires our prior written consent.
              Third-party trade marks shown on this website remain the property of their
              respective owners.
            </p>

            <h3>Acceptable use</h3>
            <p>
              You must not use this website for any unlawful purpose, or in any way that could
              damage, disable or interfere with it. Unauthorised use of this website may give rise
              to a claim for damages and may be a criminal offence.
            </p>

            <h3>Links to other websites</h3>
            <p>
              This website may link to other websites for your convenience. These links do not
              mean that we endorse those websites, and we are not responsible for their content or
              privacy practices.
            </p>

            <h3>Governing law</h3>
            <p>
              These terms, and any dispute arising from your use of this website, are governed by
              the laws of the Grand Duchy of Luxembourg. The courts of Luxembourg City have
              exclusive jurisdiction.
            </p>

            <h3>Changes to these terms</h3>
            <p>We may update these terms from time to time. The version published on this page applies.</p>
          </Section>

          <Section id="disclosures" number={2} title="Important disclosures">
            <h3>No offer or solicitation</h3>
            <p>
              Nothing on this website is an offer, solicitation or recommendation to buy, sell or
              subscribe for any securities or other financial instruments, in any jurisdiction. You
              should obtain independent financial, legal and tax advice before making any
              investment decision.
            </p>

            <h3>Programme information</h3>
            <p>
              Information about the Africa Agribusiness Bond and any other Grain54 programme is
              indicative only and subject to final structuring, regulatory approvals and
              transaction documentation. Any investment may only be made through the definitive
              offering and transaction documents, by eligible investors, where the law allows.
            </p>

            <h3>Forward-looking statements</h3>
            <p>
              Statements about plans, objectives and expected impact reflect current expectations
              and involve risks and uncertainties. Actual outcomes may differ.
            </p>
          </Section>

          <Section id="privacy" number={3} title="Privacy policy">
            <h3>Who we are</h3>
            <p>
              Grain54 S.à r.l., 26 rue Goethe, L-1637 Luxembourg, is the controller of the personal
              data collected through this website. We process personal data in line with the EU
              General Data Protection Regulation (GDPR), Luxembourg data protection law and the
              data protection laws of the countries where we operate. For any privacy question,
              please reach us through our <ContactLink />.
            </p>

            <h3>What we collect</h3>
            <ul>
              <li>
                <strong>Contact form details:</strong> your name, organisation, email, role, country
                and message.
              </li>
              <li>
                <strong>Technical data:</strong> your IP address, browser and device type, collected
                automatically when you visit, to run and secure the website.
              </li>
              <li>
                <strong>Updates:</strong> if you choose to receive them, your email address for news
                about Grain54 and its programmes.
              </li>
            </ul>

            <h3>How we use it, and why</h3>
            <ul>
              <li>
                To respond to your enquiry: based on your consent and our legitimate interest in
                replying to you.
              </li>
              <li>To operate, secure and improve the website: based on our legitimate interests.</li>
              <li>To send updates: only with your explicit consent, which you can withdraw at any time.</li>
              <li>To meet legal obligations, where applicable.</li>
            </ul>

            <h3>How long we keep it</h3>
            <p>
              We keep enquiry details for up to 12 months after our last contact with you, unless a
              continuing business relationship or the law requires us to keep them longer.
            </p>

            <h3>Who we share it with</h3>
            <p>
              We share personal data only with service providers who help us run this website and
              our communications (such as hosting and email), under contracts that protect your
              data, and with public authorities where the law requires it. We never sell personal
              data.
            </p>

            <h3>International transfers</h3>
            <p>
              We work across Europe and Africa. Where personal data is transferred outside the
              European Economic Area, we use appropriate safeguards, such as the European
              Commission’s standard contractual clauses.
            </p>

            <h3>Security</h3>
            <p>
              We use appropriate technical and organisational measures to protect personal data
              against loss, misuse and unauthorised access. No method of transmission over the
              internet is completely secure, but we follow recognised industry standards. If a
              personal data breach occurs, we will notify the supervisory authority within 72
              hours where required, and inform affected individuals without undue delay where the
              breach is likely to put their rights at high risk.
            </p>

            <h3>Your rights</h3>
            <p>
              You have the right to access, correct or delete your personal data, to restrict or
              object to its processing, to receive it in a portable format, and to withdraw consent
              at any time. To exercise these rights, send us a request through our <ContactLink />,
              mentioning “Privacy request” in your message. You may also complain to the Luxembourg
              data protection authority, the Commission nationale pour la protection des données
              (CNPD), or to the authority where you live.
            </p>

            <h3>Cookies</h3>
            <p>
              This website uses only the cookies needed for it to work. You can also block cookies
              in your browser settings.
            </p>

            <h3>Changes to this policy</h3>
            <p>
              We may update this policy from time to time. Material changes will be shown on this
              page with a new “last updated” date.
            </p>
          </Section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
