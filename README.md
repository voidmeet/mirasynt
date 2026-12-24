# Mirasynt — company website (v2)

Multi-page marketing site for **Mirasynt** — *Built to work as one.*
Next.js 15 (App Router, fully static), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

Deploys as-is to Vercel (or any Node host). Every page is pre-rendered.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, services index, principles, process, engagement models, honest "we're new" note, careers teaser, FAQ, CTA |
| `/services` | All 12 services grouped into 4 practices |
| `/services/[slug]` | One page per service: deliverables, fit, typical tools, process, related services |
| `/approach` | Delivery process, communication cadence, engineering standards |
| `/about` | Story, the name, principles, where we work |
| `/careers` | Priority BDE role, 38 roles across 7 teams, perks, hiring process |
| `/contact` | Short project-brief form + direct email/phone |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/opengraph-image` | SEO, AI-assistant summary, social card |

## Editing content

All copy lives in `data/` — no component changes needed for most edits:

- `data/site.ts` — company facts: email, phones, location, **social links** (empty links are hidden)
- `data/services.ts` — practices, services, deliverables, tools, tech marquee
- `data/content.ts` — process, engagement models, principles, quality standards, FAQs
- `data/roles.ts` — open roles, featured role, perks, hiring steps

## Design system

- **Palette:** warm paper `#F4F2ED`, ink `#0C0C0E`, ultramarine accent `#2E3BFF`
  (carried over from the v1 brand blue), vermilion `#FF5A1F` used only for
  status and priority.
- **Type:** Geist Sans (display + body), Instrument Serif italic for accent
  words, Geist Mono for labels. All fonts are self-hosted (no Google Fonts
  request at build or runtime).
- **Signature:** the "convergence" figure — eight discipline strands merging
  into one product line — and the matching logo mark. Pure SVG/CSS.
- **Motion:** CSS only (headline rise, stroke draw-in, scroll reveals via a
  single IntersectionObserver). Respects `prefers-reduced-motion`; content is
  never hidden when JavaScript is off.

## Notes

- **Contact form** has no backend yet: submitting opens the visitor's email
  app with a pre-filled brief. To collect submissions directly, replace
  `handleSubmit` in `components/contact/contact-form.tsx` with a POST to a
  form service or an API route.
- **Structured data:** Organization, WebSite, FAQPage, Service and
  BreadcrumbList JSON-LD are emitted on the relevant pages.
