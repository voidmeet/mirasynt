# Mirasynt — Coming Soon

Production-ready "coming soon" + hiring page for **Mirasynt**
("Built to work as one"). Next.js 15 App Router, TypeScript, Tailwind,
Framer Motion, Lenis smooth scroll.

## 1. Create the project (if starting fresh)

```bash
npx create-next-app@latest mirasynt --typescript --tailwind --app --no-src-dir --import-alias "@/*"
cd mirasynt
```

If you're dropping these files into that scaffold, overwrite the generated
`app/`, remove the generated `app/page.tsx` sample content, and copy in
every file from this project as-is.

## 2. Install dependencies

```bash
npm install framer-motion lenis lucide-react clsx tailwind-merge class-variance-authority @radix-ui/react-slot
npm install -D tailwindcss-animate
```

(`shadcn/ui` primitives used here — Button pattern, card surfaces — are
hand-rolled directly with Tailwind + `class-variance-authority` in
`components/ui/`, matching shadcn's own conventions, so there's no CLI
lock-in. To pull in additional shadcn components later: `npx shadcn@latest add <component>`.)

## 3. Run it

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 4. Build for production / deploy to Vercel

```bash
npm run build
npm run start
# or simply
vercel deploy
```

## Project structure

```
app/
  layout.tsx          Fonts (Space Grotesk / Inter / JetBrains Mono), metadata
  page.tsx             Orchestrates the intro → sections
  globals.css          Tokens, glass utilities, focus states, reduced-motion
components/
  sections/
    reveal.tsx         Load-sequence: converging lines → wordmark → header handoff
    hero.tsx
    services.tsx
    hiring.tsx         Featured BDE card + dual marquee of all other roles
    why-join.tsx       Bento grid of perks
    contact.tsx        Contact cards + footer
  layout/
    header.tsx         Sticky nav, receives the wordmark via shared layoutId
  background/
    ambient-background.tsx   Grid + drifting glow blobs + pointer-following light
  ui/
    magnetic-button.tsx
    glow-card.tsx       Glass card w/ pointer-tracked glow + 3D tilt
    copy-button.tsx
  providers/
    smooth-scroll-provider.tsx   Lenis, skipped under prefers-reduced-motion
data/
  services.ts, roles.ts, perks.ts
lib/
  utils.ts             cn() class merge helper
```

## Design notes

- **Palette:** near-black base (`#05060A`) with two glass surface tones, a
  blue → violet "convergence" accent pair, cyan as a tertiary highlight, and
  a warm amber reserved *only* for the hiring section's priority role so
  that card reads as a distinct call-to-action, not just another tile.
- **Type system:** Space Grotesk (display) + Inter (body) + JetBrains Mono
  (eyebrows/labels) — the mono face is a deliberate nod to the engineering
  identity, used only for small system-y labels, never body copy.
- **Signature moment:** the reveal doesn't just fade in a logo — two lines
  converge from opposite edges and the wordmark assembles at the meeting
  point, then morphs (shared `layoutId`) into the header logo. It's the
  tagline, animated: *built to work as one*.
- **Accessibility:** visible focus rings on every interactive element,
  `prefers-reduced-motion` respected (Lenis disabled, all animation
  durations collapsed), semantic headings, `aria-label`s on icon-only
  buttons, marquee content is duplicated for the loop but decorative —
  role names are also legible/static in the featured card and via the
  "send your profile anyway" link for anyone who needs the plain list.
