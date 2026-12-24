# Mirasynt: company website (v3, "Pulse")

Marketing site for **Mirasynt**, *Built to work as one.* Next.js 15 (App Router, fully static), TypeScript,
Tailwind CSS, GSAP (ScrollTrigger, SplitText), Lenis and Three.js.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

Every page is pre-rendered; deploys as-is to Vercel or any Node host.

## Brand

The identity is **Pulse**: a wide Michroma wordmark whose i-dot is a pulsing red star, after Mira (Latin for
"wonderful"), a red giant that brightens and dims, and *synt* from synthesis.

- `brand/kit/`: the logo kit, with SVG and PNG masters, web icons, guidelines page (`guidelines.html`) and the
  generator sources (`source/`).
- `brand/concepts/`: the five round-1 logo concepts, kept for reference.
- `components/brand/logo-data.ts`: wordmark and monogram geometry generated from the kit masters.

Palette: midnight `#070B24`, space `#121A4A`, Mira `#FF4D2E`, flare `#FFB547`, ice `#E9ECFF`.
Type: Michroma (display), Schibsted Grotesk (text), both self-hosted under `app/fonts/`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | WebGL star hero, synthesis scene, services rail, process track, engagement picker, principles, FAQ |
| `/services`, `/services/[slug]` | 12 services in 4 practices; one page per service |
| `/approach` | Process, communication cadence, engineering standards |
| `/about` | Story, the name, principles |
| `/careers` | Priority role, 38 roles in 7 teams, perks, hiring steps |
| `/contact` | Project-brief form (opens the visitor's email app) and direct contact |

Plus `sitemap.xml`, `robots.txt`, `llms.txt`, an OG image and JSON-LD.

## Motion

All motion lives in framework-free modules so it can run with or without React:

- `lib/motion/star.ts`: the Three.js red-giant star (shader surface, corona, particle inflow).
- `lib/motion/scenes.ts`: scroll scenes, smooth scroll, cursor and magnetic buttons.

React components call these from `useEffect`. Everything respects `prefers-reduced-motion`, the star falls
back to a CSS glow without WebGL, and content stays visible without JavaScript.

## Static preview

`preview/entry.ts` runs the same motion code on a static export without the Next.js runtime, which is how
the site is previewed as plain files. Build the bundle with `npm run preview:bundle <outfile>`.

## Editing content

Copy lives in `data/`: `site.ts` (contact details and social links; empty links are hidden),
`services.ts`, `content.ts` (process, models, principles, FAQs) and `roles.ts`.
