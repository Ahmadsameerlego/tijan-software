# Tijan (تيجان) — Company Website

Marketing website for Tijan, a Saudi software house & financial consultancy.
Built with Next.js 16 (App Router), Tailwind CSS v4 and Framer Motion.
Arabic (RTL) is the default language at `/ar`, English at `/en`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000  → redirects to /ar
npm run build && npm start   # production
```

## Where to edit content (all mock data for now)

| What | File |
|---|---|
| Contact info, stats, testimonials, FAQ, process, clients, tech stack | `src/content/site.ts` |
| Services (6 detailed service pages) | `src/content/services.ts` |
| Portfolio projects & case studies | `src/content/projects.ts` |
| UI labels (nav, buttons) | `src/lib/i18n.ts` |
| Brand colors (navy + gold) | `src/app/globals.css` (`@theme`) |
| Logos | `public/brand/` |

Every text field is bilingual: `{ ar: "...", en: "..." }`.

Project images are generated mockups (`src/components/ProjectMockup.tsx`) until real screenshots are available.
The contact form is UI only (no backend yet): see `src/components/ContactForm.tsx`.

## Pages

- `/` Home · `/services` · `/services/[slug]` · `/work` · `/work/[slug]` · `/about` · `/contact`

## Deploy to Cloudflare

The site is a fully static export (`output: "export"` → `./out`) served by Cloudflare Workers static assets (`wrangler.jsonc`).
`public/_redirects` sends `/` to `/ar`, and `public/_headers` sets long caching for static files.

**Option A: from your machine**

```bash
npx wrangler login     # once, opens the browser
npm run deploy         # next build + wrangler deploy
```

`npm run preview` runs the production build locally on Cloudflare's runtime (http://localhost:8787).

**Option B: auto-deploy on every push (recommended)**

Cloudflare dashboard → Workers & Pages → Create → Import a repository → pick `tijan-software`, then:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Custom domain: Worker → Settings → Domains & Routes → Add → Custom domain (e.g. `tijan.sa`).
