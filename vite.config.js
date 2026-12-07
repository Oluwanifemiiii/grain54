import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { seo, SITE_NAME, SITE_URL } from './src/content/seo.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function seoTags(page) {
  const url = SITE_URL + (page.path === '/' ? '/' : page.path);
  const image = SITE_URL + page.image;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(page.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(page.imageAlt)}" />`,
  ].join('\n    ');
}

const SEO_BLOCK = /<!-- seo -->[\s\S]*?<!-- \/seo -->/;
const withSeo = (html, page) => html.replace(SEO_BLOCK, `<!-- seo -->\n    ${seoTags(page)}\n    <!-- /seo -->`);

// Link-preview bots don't run JavaScript, so every page needs its own HTML file
// with its title, description and image already in it. index.html gets the
// homepage tags; after the build, a copy is written for each other page
// (e.g. dist/legal/index.html), which Vercel serves at that URL.
function linkPreviews() {
  let outDir;
  return {
    name: 'link-previews',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return withSeo(html, seo.home);
    },
    closeBundle() {
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      for (const page of Object.values(seo)) {
        if (page.path === '/') continue;
        const file = resolve(outDir, `.${page.path}/index.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, withSeo(html, page));
      }
    },
  };
}

// In `npm run dev`, serve /api/enquiry from api/enquiry.js so the form works
// locally the same way it does on Vercel.
function devApi() {
  return {
    name: 'dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end();
        }
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const { POST } = await server.ssrLoadModule('/api/enquiry.js');
        const response = await POST(
          new Request('http://localhost/api/enquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: Buffer.concat(chunks),
          }),
        );
        res.statusCode = response.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Expose server-only vars (AIRTABLE_TOKEN etc.) to the dev API handler.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return { plugins: [react(), devApi(), linkPreviews()] };
});
