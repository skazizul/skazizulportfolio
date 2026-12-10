# Azizul Hosen — React Portfolio

A responsive Java Backend Developer portfolio built with React and Vite. The
existing navy, violet and cyan visual system is preserved while the app now
also includes a resume route, custom 404 page, live GitHub activity, an
accessible contact form, privacy-conscious analytics hooks, SEO assets and a
developer favicon.

## Run locally

1. Install Node.js LTS.
2. Copy .env.example to .env when you want to enable analytics or the contact
   provider.
3. Install dependencies and start Vite:

       npm install
       npm run dev

4. Open the local URL printed by Vite.

## Production build

       npm run build
       npm run preview

## Central configuration

Update personal and project URLs in src/config.js. It contains the GitHub
username, profile links, email, CV path, website domain, analytics settings,
Formspree endpoint and project links.

## Optional environment configuration

Copy .env.example to .env and configure:

- VITE_SITE_URL: the deployed site origin, used for canonical URLs, structured
  data and SEO.
- VITE_UMAMI_SCRIPT_URL and VITE_UMAMI_WEBSITE_ID: Umami tracking script and
  website identifier.
- VITE_ANALYTICS_CONSENT_REQUIRED: set to true when your legal/privacy
  requirements require opt-in consent.
- VITE_FORMSPREE_ENDPOINT: the Formspree form endpoint used by the contact
  form. Defaults to the project's configured Formspree form; override it only
  when using a different form.

No private API key or email credential is used in the browser. GitHub data is
read from the public REST API, and the contribution calendar uses the public
ghchart.rshah.org image service. Both have visible fallbacks if unavailable.

## Routes and hosting

- /: portfolio home page
- /resume: responsive CV preview, download and open-in-new-tab actions
- Any other route: custom animated 404 page

The app uses the History API for client-side navigation. The repository now
includes a Netlify fallback in public/_redirects and a Vercel rewrite in
vercel.json so unknown application routes, including /resume, resolve to the
React entry point on those hosts.

- Vercel: the included vercel.json handles the rewrite.
- Netlify: the included public/_redirects handles the rewrite.
- GitHub Pages: the included .github/workflows/deploy-pages.yml derives the
  repository base path, replaces the static SEO placeholder with the generated
  GitHub Pages URL, creates dist/404.html, and deploys the dist artifact. In
  repository Settings > Pages, select GitHub Actions as the source.

For GitHub Pages, the workflow replaces the placeholder domain in index.html,
public/robots.txt and public/sitemap.xml at build time. A repository named
skazizul.github.io publishes at the profile root; any other repository uses a
repository subpath and the workflow configures Vite for that path. The
favicon and manifest are served from public/.

## External services

- Umami: create a website in an Umami Cloud or self-hosted dashboard, then
  copy its script URL and website ID into .env. View page views and custom
  events such as CV downloads, project clicks and contact submissions in the
  Umami dashboard.
- Formspree: the contact form uses the project's configured endpoint by
  default. If you create a different Formspree form, verify its destination
  email and set its endpoint in VITE_FORMSPREE_ENDPOINT.
