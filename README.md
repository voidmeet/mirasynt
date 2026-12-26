# Mirasynt: company website (v4, "Eight pieces")

Marketing site for **Mirasynt**. *Solutions, not just services.* Next.js 15 (App Router, fully static), TypeScript,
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
| `/` | Eight skills, 12 services, problem to solution, process, ways to work, principles, careers, questions |
| `/services`, `/services/[slug]` | 12 services in 4 practices; one page per service |
| `/approach` | Process, rhythm of updates, quality standards |
| `/about` | Story, what the name means, principles |
| `/careers` | Priority role, open roles by team, perks, hiring steps |
| `/careers/[role]` | Application form for one role (`/careers/apply` when the role is not listed), sent to the company inbox |
| `/contact` | Brief builder (sent to the company inbox) and direct contact |

Plus `sitemap.xml`, `robots.txt`, `llms.txt`, a share image and JSON-LD.

## How the blocks work

- `lib/blocks/pieces.ts`: the eight shapes, their colours and every picture they make.
- `lib/blocks/table.ts`: the 3D table (drawing, physics, dragging). Loaded only when a page needs it.
- `lib/client/`: what each page does with the table. No framework code, so it also runs in the static preview.
- `lib/client/stage.ts`: the home page. Scrolling moves a playhead through six scenes and the blocks fly between them;
  at rest they can be picked up again.
- `lib/client/scroll.ts`: the domes between sections, the drift inside pictures and the m that fills as you scroll.
- `components/blocks/picture.tsx`: the same pictures as flat SVG.

Pages work without 3D, without JavaScript and with reduced motion: the flat pictures show instead. Everything
a visitor can drag also has a button or checkbox.

## Studio pictures

`public/render/` holds path-traced pictures of the same blocks. To change one, edit `lib/blocks/pieces.ts` and run:

```bash
node scripts/render/jobs.mjs > jobs.json
python scripts/render/blocks.py jobs.json png samples=48   # needs `pip install bpy`; add names to render only those
python scripts/render/pack.py png public/render            # needs `pip install pillow numpy`
```

## Loading screen

`components/layout/loader.tsx` shows the eight pieces dropping into the m on first open, on refresh and between pages
(`components/layout/enhancer.tsx` starts it on link clicks and back/forward). It waits for the page, the font and the
3D table, always lets go by itself, and never appears without JavaScript.

## Forms

Both forms post to `app/api/send/route.ts`, which emails them to `site.email` through [Resend](https://resend.com). Set these
in the hosting settings and redeploy:

| Variable | |
| --- | --- |
| `RESEND_API_KEY` | Required. A key with sending access only |
| `MAIL_TO` | Optional. Another inbox |
| `MAIL_FROM` | Optional. A sender on a domain verified in Resend, such as `Mirasynt <hello@mirasynt.com>`. The default, Resend's test sender, only delivers to the address of the Resend account itself |

If the key is missing or sending fails, the form offers the same email ready to send from the visitor's own address.

## Static preview

`preview/entry.ts` runs `lib/client` on a static export without the Next.js runtime. Build it with
`npm run preview:bundle <outfile>`.

## Editing content

Copy lives in `data/`: `site.ts` (contact details and social links; empty links are hidden),
`services.ts` (`solved` finishes the sentence "Solved when"), `content.ts` (problems, process, models, principles, FAQs) and `roles.ts`.
