# مِداد — Midad Agency

Arabic-first (RTL, `lang="ar"`) marketing-agency website for the Egyptian market, with a
full English translation toggled at runtime. Static single-page app: services, branches
across Egypt and the GCC, case studies, packages, testimonials, team, FAQs and a contact
form — no backend, no database.

## Stack

- **React 19** + **TypeScript** (strict) + **Vite 6**
- **Tailwind CSS 3** with design tokens in `src/theme/tokens.ts` (no ad-hoc hex values)
- **React Router 7** (client-side routing, prerender-free SPA)
- **Framer Motion** for the `Reveal` scroll animation (transform/opacity only)
- **Vitest** + **Testing Library** (jsdom) for tests
- **@headlessui/react**, **lucide-react** icons

## Prerequisites

- Node.js **24** (or 20+) and npm
- No global tooling required

## Install and run

```bash
npm ci            # clean, lockfile-exact install
npm run dev       # local dev server (Vite)
npm run build     # typecheck + production build into dist/
npm run preview   # serve the production build locally
npm run test      # run the Vitest suite once
npm run typecheck # tsc --noEmit
npm run check:contrast # WCAG contrast audit of the palette
```

## Editing content

All copy lives in `src/data/`, typed and mirrored AR/EN. Components never hardcode
Arabic strings; UI chrome strings live in `ui.ts`. One file per content area:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Brand name, tagline, email, phone, WhatsApp number, hours. |
| `src/data/nav.ts` | Header/footer navigation items and their AR/EN labels. |
| `src/data/services.ts` | The 16 services, deliverables and per-service details. |
| `src/data/branches.ts` | Office branches (6 Egypt + 2 GCC); exactly one `primary`. |
| `src/data/caseStudies.ts` | Portfolio case studies; `featured` items show on the home page. |
| `src/data/packages.ts` | The 3 pricing packages; exactly one `popular`. |
| `src/data/pricing.ts` | Indicative price bands used by the services pages. |
| `src/data/testimonials.ts` | Client quotes (demo content, `sample: true`). |
| `src/data/team.ts` | Team members shown on the About page. |
| `src/data/faqs.ts` | FAQ entries (the first 4 appear on the home page). |
| `src/data/pillars.ts` | The 5 home-page capability pillars. |
| `src/data/ui.ts` | Every UI label, button, heading and message (AR + EN). |

Keep both language fields filled; tests assert array sizes and AR/EN parity.

## Deploying

The build is a static `dist/` folder with SPA fallback routing.

- **Netlify (primary):** `netlify.toml` sets `npm run build` / `publish = "dist"` and a
  `/* -> /index.html 200` redirect; `public/_redirects` carries the same rule for
  static hosting that reads it at the publish root.
- **Vercel:** the root `vercel.json` rewrites every path to `/index.html`.
- Any static host works as long as unknown paths fall back to `index.html`.

### ⚠️ Before launch: replace the placeholder domain

The site currently uses the placeholder origin **`midad.example`**. It appears in:

- `public/sitemap.xml` and `public/robots.txt`
- canonical URLs and `og:url` — `src/lib/seo.ts` (`SITE_ORIGIN`)
- the Organization JSON-LD emitted by `src/components/SEOHead.tsx`

Replace it everywhere with the real production domain (and update the contact email in
`src/data/site.ts`, which also uses `@midad.example`). Search-and-replace the string
`midad.example` before going live, then re-run `npm run build` and the test suite.

## Sample data notice

All client names, case-study metrics, testimonials and team members are **fictional demo
content** for layout and SEO purposes. Testimonial records are explicitly flagged
`sample: true` and render a "Sample" badge; case-study results and team bios are equally
invented and must be replaced with real, approved content before launch. Do not present
them as real client work in a live site.

## Author
**Ahmed Yakout**
