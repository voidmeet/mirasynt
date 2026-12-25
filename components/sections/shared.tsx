import Link from "next/link";
import { Piece } from "@/components/blocks/picture";
import { Block, Cutout, Render } from "@/components/blocks/render";
import { Button } from "@/components/ui/button";
import { Rise } from "@/components/ui/scroll";
import { engagementModels, faqs, principles, processSteps } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

/** Four stages, drawn by the pieces: loose, sorted, half built, whole. */
export function Process() {
  return (
    <section className="risen on-light bg-rose pb-28 pt-20 text-plum lg:pb-52 lg:pt-32" aria-labelledby="process-title">
      <Rise color="#FF7FB0" />
      <div className="shell">
        <h2 id="process-title" className="max-w-[16ch] text-d-2">From loose pieces to a solved problem</h2>
        <ol data-lift className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <li key={s.title}>
              <Render name={`step-${i + 1}`} className="aspect-[5/4]" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 92vw" />
              <h3 className="mt-6 text-d-3">{s.title}</h3>
              <p className="mt-1 font-bold">{s.duration}</p>
              <p className="mt-3">{s.body}</p>
              <p className="mt-3">You get: {s.outputs.map((o) => o.charAt(0).toLowerCase() + o.slice(1)).join(", ")}.</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Three ways to work together, measured in pieces. */
export function Engagement() {
  return (
    <section className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="engagement-title">
      <Rise color="#fff" />
      <div className="shell">
        <h2 id="engagement-title" className="text-d-2">How much of the set do you need?</h2>
        <ul className="mt-12 lg:mt-16">
          {engagementModels.map((m) => (
            <li key={m.title} className="grid gap-x-10 gap-y-5 border-t-2 border-plum py-9 md:grid-cols-12 lg:py-11">
              <div className="-ml-3 flex items-start md:col-span-4" aria-hidden="true">
                {Array.from({ length: m.sets }, (_, i) => (
                  <Cutout key={i} name={m.pieces.length < 8 ? "m-start" : "m-white"} width={560} height={421} className="h-24 w-auto lg:h-28" />
                ))}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-d-3">{m.title}</h3>
                <p className="mt-1.5 font-bold text-ink-soft">{m.duration}</p>
              </div>
              <div className="md:col-span-4">
                <p>{m.body}</p>
                <p className="mt-3"><strong>Choose this if</strong> {m.best.charAt(0).toLowerCase() + m.best.slice(1)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Principles({ title = "What you can hold us to", intro }: { title?: string; intro?: string }) {
  return (
    <section className="risen bg-plum pb-28 pt-20 text-white lg:pb-52 lg:pt-32" aria-labelledby="principles-title">
      <Rise color="#35093A" />
      <div className="shell">
        <h2 id="principles-title" className="max-w-[18ch] text-d-2">{title}</h2>
        {intro && <p className="mt-6 max-w-2xl text-lead text-lilac">{intro}</p>}
        <ul className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title}>
              <Block id={p.piece} className="-ml-3 h-24 w-24" />
              <h3 className="mt-3 text-2xl tracking-tight">{p.title}</h3>
              <p className="mt-2 max-w-sm text-lilac">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="faq-title">
      <Rise color="#fff" />
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-d-2">Questions we hear first</h2>
          <p className="mt-5 text-ink-soft">
            Something else? <a href={mailto(site.email, "Question for Mirasynt")} className="text-link text-ink">Ask us by email</a>.
          </p>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="faq border-t-2 border-plum last:border-b-2">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-xl font-bold leading-snug lg:py-6 lg:text-2xl">
                {f.q}
                <Piece id="dome2" className="turn h-7 w-7 shrink-0" />
              </summary>
              <p className="max-w-[42rem] pb-7 text-lg text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing({
  title = "Tell us the problem",
  body = "Pick what you need or just describe what is going wrong. We reply within one business day with how we would solve it.",
  action = { label: "Build your brief", href: "/contact" },
}: {
  title?: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  return (
    <section className="risen on-light bg-marigold text-plum">
      <Rise color="#FFB21A" />
      <div className="shell grid items-center gap-10 pb-28 pt-20 lg:grid-cols-12 lg:pb-48 lg:pt-28">
        <div className="lg:col-span-7">
          <h2 className="max-w-[12ch] text-d-1">{title}</h2>
          <p className="mt-9 max-w-md text-lead">{body}</p>
          <div className="mt-9"><Button href={action.href} look="plum">{action.label}</Button></div>
        </div>
        <Cutout name="closing" width={1300} height={986} className="h-auto w-full max-w-lg lg:col-span-5 lg:max-w-none" />
      </div>
    </section>
  );
}

/** Services as pictures, with their names. */
export function ServiceTiles({ list = services, light = true }: { list?: typeof services; light?: boolean }) {
  return (
    <ul data-lift className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`} className="group block">
            <Render name={s.picture} className="aspect-[4/3]" />
            <span className="mt-4 block text-2xl font-bold tracking-tight group-hover:underline">{s.title}</span>
            <span className={light ? "mt-1 block text-ink-soft" : "mt-1 block text-lilac"}>{s.short}</span>
            <span className="mt-2 block max-w-sm"><strong>Solved when</strong> {s.solved}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
