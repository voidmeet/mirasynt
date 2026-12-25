# Mirasynt: company website

Marketing site for **Mirasynt**. *Eight disciplines, one accountable team.* Next.js 15 (App Router, fully
static), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

Every page is pre-rendered; deploys as-is to Vercel or any Node host.

## The idea

Mirasynt has eight letters and means "look at in wonder" and "put together". The m in the logo is made of eight
shapes, one for each discipline in the team. The site shows those shapes as cast glass in a studio: the home page
walks around the m while it comes apart into its eight disciplines, and every service has its own arrangement.

- `brand/kit/`: logo files (SVG and PNG) and how to use them. `npm run brand` rebuilds them and the web icons.
- `brand/concepts/`: earlier logo concepts, kept for reference.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Opening scene, 12 services, example documents, ways to work, commitments, questions |
| `/services`, `/services/[slug]` | 12 services in 4 practices; one page per service |
| `/approach` | Process, rhythm of updates, quality standards |
| `/about` | Story, what the name means, principles |
| `/careers` | Priority role, open roles by team, perks, hiring steps |
| `/contact` | Project enquiry (opens the visitor's email app) and direct contact |

Plus `sitemap.xml`, `robots.txt`, `llms.txt`, a share image and JSON-LD.

## Images and motion

- `public/hero/`: 32 frames of the opening, wide (`l00` to `l31`) and square for phones (`s00` to `s31`).
  `lib/client/hero.ts` draws the frame that matches the scroll position. With reduced motion, or without
  JavaScript, the first and last frames show as two still scenes.
- `public/glass/`: one render per service and page, in two sizes.
- `scripts/render/`: the Blender scenes behind both (`pip install bpy`, then `python hero.py` or `python stills.py`).
- `lib/blocks/pieces.ts`: the eight shapes, their colours and arrangements, shared by the logo and the renders.
- `components/layout/loader.tsx`: the loading screen on first open and refresh. It follows real progress, never
  stays longer than about 5 seconds, and does not appear without JavaScript.

## Static preview

`preview/entry.ts` runs `lib/client` on a static export without the Next.js runtime. Build it with
`npm run preview:bundle <outfile>`.

## Editing content

Copy lives in `data/`: `site.ts` (contact details and social links; empty links are hidden),
`services.ts`, `content.ts` (process, models, principles, FAQs) and `roles.ts`.
