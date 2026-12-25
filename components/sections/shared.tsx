import Link from "next/link";
import { Picture, Piece } from "@/components/blocks/picture";
import { Button } from "@/components/ui/button";
import { engagementModels, faqs, principles, processSteps } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

/** Four stages, drawn by the pieces: loose, sorted, half built, whole. */
export function Process() {
  return (
    <section className="on-light bg-rose py-20 text-plum lg:py-32" aria-labelledby="process-title">
      <div className="shell">
        <h2 id="process-title" className="max-w-[16ch] text-d-2">From loose pieces to a working product</h2>
        <ol className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {processSteps.map((s) => (
            <li key={s.title}>
              <div className="flex aspect-[5/4] items-center justify-center bg-plum p-[13%] text-white/50">
                <Picture name={s.picture} only={s.show} className="h-full w-full" />
              </div>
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
    <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="engagement-title">
      <div className="shell">
        <h2 id="engagement-title" className="text-d-2">How much of the set do you need?</h2>
        <ul className="mt-12 lg:mt-16">
          {engagementModels.map((m) => (
            <li key={m.title} className="grid gap-x-10 gap-y-5 border-t-2 border-plum py-9 md:grid-cols-12 lg:py-11">
              <div className="flex items-start gap-4 md:col-span-4" aria-hidden="true">
                {Array.from({ length: m.sets }, (_, i) => (
                  <Picture key={i} name="m" tone="light" only={m.pieces} className="h-16 w-auto text-plum/35 lg:h-20" />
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
    <section className="bg-plum py-20 text-white lg:py-32" aria-labelledby="principles-title">
      <div className="shell">
        <h2 id="principles-title" className="max-w-[18ch] text-d-2">{title}</h2>
        {intro && <p className="mt-6 max-w-2xl text-lead text-lilac">{intro}</p>}
        <ul className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title}>
              <Piece id={p.piece} className="h-14 w-14" />
              <h3 className="mt-5 text-2xl tracking-tight">{p.title}</h3>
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
    <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="faq-title">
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
  title = "Your turn to put it together",
  body = "Pick the pieces you need and send us the brief. We reply within one business day.",
  action = { label: "Build your brief", href: "/contact" },
}: {
  title?: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  return (
    <section className="on-light overflow-hidden bg-marigold text-plum">
      <div className="shell grid items-end gap-10 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="pb-4 lg:col-span-7 lg:pb-28">
          <h2 className="max-w-[12ch] text-d-1">{title}</h2>
          <p className="mt-9 max-w-md text-lead">{body}</p>
          <div className="mt-9"><Button href={action.href} look="plum">{action.label}</Button></div>
        </div>
        <Picture name="sorted" tone="mono" className="-mb-[9%] w-full text-plum lg:col-span-5" />
      </div>
    </section>
  );
}

/** Services as pictures, with their names. */
export function ServiceTiles({ list = services, light = true }: { list?: typeof services; light?: boolean }) {
  return (
    <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`} className="group block">
            <span className="flex aspect-[16/10] items-center justify-center bg-plum p-8 transition-colors duration-200 group-hover:bg-indigo">
              <Picture name={s.picture} className="h-full max-h-44 w-full" />
            </span>
            <span className="mt-4 block text-2xl font-bold tracking-tight group-hover:underline">{s.title}</span>
            <span className={light ? "mt-1 block text-ink-soft" : "mt-1 block text-lilac"}>{s.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
