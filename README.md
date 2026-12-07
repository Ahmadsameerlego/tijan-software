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
