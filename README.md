# Mirasynt: company website (v4, "Eight pieces")

Marketing site for **Mirasynt**. *Eight pieces, one team.* Next.js 15 (App Router, fully static), TypeScript,
Tailwind CSS, Three.js for the blocks and Matter.js for how they move.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

Every page is pre-rendered; deploys as-is to Vercel or any Node host.

## The idea

Mirasynt has eight letters and means "look at in wonder" and "put together". The m in the logo is made of eight
shapes. On the site those shapes are blocks on a table: visitors put the m together, take a skill out to see what
breaks, and watch the same eight pieces become a picture for each of the 12 services. On the contact page, the
blocks they place write the brief.

- `brand/kit/`: logo files (SVG and PNG) and how to use them. `npm run brand` rebuilds them and the web icons.
- `brand/concepts/`: earlier logo concepts, kept for reference.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Build the m, eight skills, 12 services, process, ways to work, principles, careers, questions |
| `/services`, `/services/[slug]` | 12 services in 4 practices; one page per service |
| `/approach` | Process, rhythm of updates, quality standards |
| `/about` | Story, what the name means, principles |
| `/careers` | Priority role, open roles by team, perks, hiring steps |
| `/contact` | Brief builder (opens the visitor's email app) and direct contact |

Plus `sitemap.xml`, `robots.txt`, `llms.txt`, a share image and JSON-LD.

## How the blocks work

- `lib/blocks/pieces.ts`: the eight shapes, their colours and every picture they make.
- `lib/blocks/table.ts`: the 3D table (drawing, physics, dragging). Loaded only when a page needs it.
- `lib/client/`: what each page does with the table. No framework code, so it also runs in the static preview.
- `components/blocks/picture.tsx`: the same pictures as flat SVG.

Pages work without 3D, without JavaScript and with reduced motion: the flat pictures show instead. Everything
a visitor can drag also has a button or checkbox.

## Loading screen

`components/layout/loader.tsx` shows the eight pieces dropping into the m on first open, on refresh and between pages
(`components/layout/enhancer.tsx` starts it on link clicks and back/forward). It waits for the page, the font and the
3D table, always lets go by itself, and never appears without JavaScript.

## Static preview

`preview/entry.ts` runs `lib/client` on a static export without the Next.js runtime. Build it with
`npm run preview:bundle <outfile>`.

## Editing content

Copy lives in `data/`: `site.ts` (contact details and social links; empty links are hidden),
`services.ts`, `content.ts` (process, models, principles, FAQs) and `roles.ts`.
