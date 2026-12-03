// Links, navigation and footer content shared by every page.
// Paths starting with "/" are app routes; "/legal" and social links are placeholders.

export const siteLinks = {
  home: '/',
  about: '/#about',
  platform: '/#solutions',
  impact: '/#impact',
  partner: '/#partner',
  contact: '/#contact',
  mandate: '/#opportunity',
  projects: '/#projects',
  esg: '/#esg',
  programme: '/programmes/africa-agribusiness-bond',
  privacy: '/legal#privacy',
  terms: '/legal#terms',
  disclosures: '/legal#disclosures',
};

export const mainNav = [
  { id: 'about', label: 'About', href: siteLinks.about },
  { id: 'platform', label: 'Platform', href: siteLinks.platform },
  { id: 'programmes', label: 'Programmes', href: siteLinks.programme, hasMenu: true },
  { id: 'impact', label: 'Impact', href: siteLinks.impact },
];

export const footerColumns = [
  [
    {
      heading: { label: 'About Grain54', href: siteLinks.about },
      links: [
        { label: 'Our mandate', href: siteLinks.mandate },
        { label: 'Transformative projects', href: siteLinks.projects },
        { label: 'Social impact', href: siteLinks.impact },
        { label: 'ESG commitments', href: siteLinks.esg },
      ],
    },
  ],
  [
    {
      heading: { label: 'Programmes', href: siteLinks.programme },
      links: [{ label: 'Africa Agribusiness Bond', href: siteLinks.programme }],
    },
    {
      heading: { label: 'Contact us', href: siteLinks.contact },
      links: [{ label: 'Start a conversation', href: siteLinks.contact }],
    },
  ],
];

export const legalNav = [
  { label: 'Privacy policy', href: siteLinks.privacy },
  { label: 'Terms of use', href: siteLinks.terms },
  { label: 'Important disclosures', href: siteLinks.disclosures },
];

export const socialLinks = [
  { network: 'facebook', label: 'Grain54 on Facebook', href: '#facebook' },
  { network: 'linkedin', label: 'Grain54 on LinkedIn', href: '#linkedin' },
  { network: 'youtube', label: 'Grain54 on YouTube', href: '#youtube' },
  { network: 'x', label: 'Grain54 on X', href: '#x' },
];
