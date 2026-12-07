// Link-preview (Open Graph / Twitter) content for each page, from the client's
// "Grain54 Link Previews" deck. Used in two places:
//   - vite.config.js writes these tags into each page's HTML at build time,
//     because link-preview bots (WhatsApp, LinkedIn, Slack, X…) don't run JS;
//   - the pages use `title` for the browser tab.
// Keep this file free of imports so vite.config.js can load it in Node.

export const SITE_URL = 'https://grain54.com';
export const SITE_NAME = 'Grain54';

export const seo = {
  home: {
    path: '/',
    title: 'Grain54 | Financing the Future of African Agriculture',
    description:
      'Grain54 is a Luxembourg-based agricultural finance platform mobilising institutional capital for agribusinesses and strategic projects across Africa.',
    image: '/og/grain54.jpg',
    imageAlt: 'Grain54 — Financing the Future of African Agriculture.',
  },
  programme: {
    path: '/programmes/africa-agribusiness-bond',
    title: 'Africa Agribusiness Bond | Grain54',
    description:
      'A pan-African programme mobilising institutional capital for agribusiness growth and strategic projects, deployed through partner banks.',
    image: '/og/africa-agribusiness-bond.jpg',
    imageAlt: 'Africa Agribusiness Bond. A Grain54 flagship programme.',
  },
  legal: {
    path: '/legal',
    title: 'Legal information | Grain54',
    description: 'Terms of use, important disclosures and privacy policy for the Grain54 website.',
    image: '/og/grain54.jpg',
    imageAlt: 'Grain54 — Financing the Future of African Agriculture.',
  },
};
