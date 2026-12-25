import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shot } from "@/components/ui/shot";
import { engagementModels, faqs, principles, processSteps } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

export function Process({ title = "How a project runs" }: { title?: string }) {
  return (
    <section className="on-light bg-[#EBDDEE] py-20 lg:py-32" aria-labelledby="process-title">
      <div className="shell">
        <h2 id="process-title" className="max-w-[18ch] text-d-2">{title}</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <li key={s.title} className="flex flex-col border-t-2 border-plum pt-5">
              <h3 className="text-d-3">{i + 1}. {s.title}</h3>
              <p className="mt-1 font-bold text-ink-soft">{s.duration}</p>
              <p className="mt-4">{s.body}</p>
              <ul className="mt-5 lg:mt-auto lg:pt-5">
                {s.outputs.map((o) => <li key={o} className="border-t border-plum/25 py-2 font-bold">{o}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const rows = [
  { label: "Length", key: "duration" },
  { label: "Price", key: "billing" },
  { label: "You end up with", key: "outcome" },
  { label: "Right when", key: "best" },
] as const;

/** Three ways to work together, side by side. */
export function Engagement() {
  return (
    <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="engagement-title">
      <div className="shell">
        <h2 id="engagement-title" className="text-d-2">Three ways to work with us</h2>
        <table className="compare mt-16 hidden w-full text-left md:table">
          <thead>
            <tr>
              <td />
              {engagementModels.map((m) => (
                <th key={m.title} scope="col"><span className="text-d-3">{m.title}</span><span className="mt-2 block font-normal text-ink-soft">{m.body}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <th scope="row">{r.label}</th>
                {engagementModels.map((m) => <td key={m.title}>{m[r.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-10 space-y-12 md:hidden">
          {engagementModels.map((m) => (
            <li key={m.title} className="border-t-2 border-plum pt-5">
              <h3 className="text-d-3">{m.title}</h3>
              <p className="mt-2 text-ink-soft">{m.body}</p>
              <dl className="mt-5">
                {rows.map((r) => (
                  <div key={r.key} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-t border-plum/30 py-3">
                    <dt className="font-bold">{r.label}</dt>
                    <dd>{m[r.key]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Principles({ title = "What we commit to on every project" }: { title?: string }) {
  return (
    <section className="bg-forest text-white" aria-labelledby="principles-title">
      <div className="shell grid gap-x-14 gap-y-10 py-20 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-5">
          <h2 id="principles-title" className="max-w-[13ch] text-d-2 lg:sticky lg:top-28">{title}</h2>
        </div>
        <dl className="lg:col-span-7">
          {principles.map((p) => (
            <div key={p.title} className="grid gap-x-8 gap-y-1.5 border-t border-white/35 py-6 last:border-b sm:grid-cols-[15rem_1fr]">
              <dt className="text-xl font-bold tracking-tight">{p.title}</dt>
              <dd className="text-lg text-white/85">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** We have no client list to show yet, so we say that, and offer a small first step instead. */
export function StartSmall() {
  return (
    <section className="tint-indigo overflow-hidden text-white" aria-labelledby="small-title">
      <div className="grid items-stretch lg:grid-cols-2">
        <Shot name="ai-solutions" className="aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[40rem]" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-16 lg:py-28 2xl:pr-[max(4rem,calc((100vw-90rem)/2+3rem))]">
          <h2 id="small-title" className="text-d-2">We are a young company. Test us on something small.</h2>
          <p className="mt-6 max-w-xl text-lead text-lilac">
            Start with a Discovery Sprint: one to two weeks, at a fixed price. You work with our founders and get a written scope, architecture, prototype and estimate. They are yours to keep, whoever builds it.
          </p>
          <div className="mt-9"><Button href="/contact?start=discovery">Plan a Discovery Sprint</Button></div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="faq-title">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-d-2">Common questions</h2>
          <p className="mt-5 text-ink-soft">
            Something else? <a href={mailto(site.email, "Question for Mirasynt")} className="text-link text-ink">Ask us by email</a>.
          </p>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="faq border-t border-plum/35 last:border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-xl font-bold leading-snug lg:py-6">
                {f.q}
                <svg viewBox="0 0 20 20" className="turn h-5 w-5 shrink-0" aria-hidden="true"><path d="M3 7l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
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
  title = "Tell us what you need to build",
  body = "Write to us or call. We reply within one business day, and the first call is with the people who would do the work.",
  action = { label: "Discuss your project", href: "/contact" },
}: {
  title?: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  return (
    <section className="tint-plum relative overflow-hidden text-white">
      <Shot name="contact" className="page-shot" />
      <div className="shell relative pb-20 pt-[72vw] sm:pt-[60vw] lg:py-36">
        <div className="lg:w-1/2">
          <h2 className="text-d-2">{title}</h2>
          <p className="mt-6 max-w-md text-lead text-lilac">{body}</p>
          <div className="mt-9"><Button href={action.href}>{action.label}</Button></div>
          <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-1 text-lg font-bold">
            {site.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="inline-block py-1.5 hover:underline">{p.display}</a></li>)}
            <li><a href={`mailto:${site.email}`} className="inline-block py-1.5 hover:underline">{site.email}</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Services with their renders. */
export function ServiceTiles({ list = services }: { list?: typeof services }) {
  // Rows always fill: threes, with a leading pair of larger tiles when the count needs it.
  const pair = list.length % 3 === 0 ? 0 : 2;
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
      {list.map((s, i) => (
        <li key={s.slug} className={i < pair ? "lg:col-span-3" : "lg:col-span-2"}>
          <Link href={`/services/${s.slug}`} className="group block">
            <span className="block overflow-hidden bg-plum-deep">
              <Shot name={s.slug} className="tile-shot aspect-[4/3] w-full lg:aspect-[3/2]" sizes="(min-width: 1024px) 48vw, (min-width: 640px) 50vw, 100vw" />
            </span>
            <span className="mt-4 block text-2xl font-bold tracking-tight group-hover:underline">{s.title}</span>
            <span className="mt-1 block text-ink-soft">{s.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
