import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { practices, servicesByPractice, stackMarquee } from "@/data/services";
import { engagementModels, faqs, principles, processSteps } from "@/data/content";
import { site } from "@/data/site";
import { cn, mailto } from "@/lib/utils";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/* ------------------------------------------------------------------ */
/* Page hero used by inner pages                                       */
/* ------------------------------------------------------------------ */
export function PageHero({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="grid-paper relative border-b border-line pb-16 pt-32 lg:pb-24 lg:pt-44">
      <div className="shell">
        <p className="label fade-in">{label}</p>
        <h1 className="rise mt-6 max-w-5xl text-display-lg font-semibold">{title}</h1>
        {intro && (
          <p className="fade-in mt-8 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl" style={{ "--d": "350ms" } as React.CSSProperties}>
            {intro}
          </p>
        )}
        {children && (
          <div className="fade-in mt-10" style={{ "--d": "500ms" } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

/** Splits a headline into lines for the CSS rise animation. */
export function Lines({ lines }: { lines: React.ReactNode[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
        </span>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Tech marquee                                                        */
/* ------------------------------------------------------------------ */
export function StackMarquee({ dark }: { dark?: boolean }) {
  const items = [...stackMarquee, ...stackMarquee];
  return (
    <div
      className={cn(
        "marquee relative overflow-hidden border-y py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        dark ? "border-line-dark" : "border-line",
      )}
    >
      <p className="sr-only">Technologies we work with: {stackMarquee.join(", ")}.</p>
      <div className="marquee-track flex w-max items-center gap-12" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap text-2xl font-medium tracking-[-0.03em] text-ink/70 sm:text-3xl">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Practices → services index                                          */
/* ------------------------------------------------------------------ */
export function PracticesIndex({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="border-t border-ink">
      {practices.map((p) => (
        <div key={p.id} className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:py-16" data-reveal>
          <div className="lg:col-span-5">
            <p className="font-mono text-sm text-accent">{p.index}</p>
            <H className="mt-3 text-display-sm font-semibold">{p.title}</H>
            <p className="mt-4 max-w-md text-ink-muted">{p.summary}</p>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-7 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
            {servicesByPractice(p.id).map((s) => (
              <li key={s.slug} className="bg-paper">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-ink hover:text-paper"
                >
                  <div className="flex items-start justify-between gap-4">
                    <s.icon className="h-6 w-6 text-accent transition-colors group-hover:text-accent-bright" strokeWidth={1.5} aria-hidden="true" />
                    <ArrowUpRight className="h-5 w-5 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.02em]">{s.title}</p>
                    <p className="mt-1.5 text-[15px] leading-snug text-ink-muted transition-colors group-hover:text-paper/65">{s.short}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Principles (dark)                                                   */
/* ------------------------------------------------------------------ */
export function PrinciplesSection({ label = "Why Mirasynt" }: { label?: string }) {
  return (
    <section className="grid-ink relative bg-ink py-24 text-paper lg:py-36" aria-labelledby="principles-title">
      <div className="shell">
        <SectionHeading
          dark
          id="principles-title"
          label={label}
          title={
            <>
              Every discipline in one room.{" "}
              <span className="serif-accent text-accent-bright">Nothing lost in hand-offs.</span>
            </>
          }
          intro="Most projects fail between teams — design to engineering, engineering to ops, agency to client. Mirasynt is built so those seams don't exist."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className="bg-ink p-8 lg:p-10" data-reveal style={delay((i % 3) * 80)}>
              <p className="font-mono text-sm text-paper/40">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/60">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process timeline                                                    */
/* ------------------------------------------------------------------ */
export function ProcessSection({ compact }: { compact?: boolean }) {
  return (
    <section className="py-24 lg:py-36" aria-labelledby="process-title">
      <div className="shell">
        <SectionHeading
          id="process-title"
          label="How we work"
          title={
            <>
              From first call to production, <span className="serif-accent">in four moves.</span>
            </>
          }
          intro="A fixed rhythm that keeps projects predictable: short discovery, tested designs, two-week build cycles and a clean launch."
        />
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-0">
          {processSteps.map((s, i) => (
            <li
              key={s.title}
              className="relative flex flex-col rounded-2xl border border-line bg-paper-raised p-7 lg:rounded-none lg:border-y-0 lg:border-l lg:border-r-0 lg:bg-transparent lg:px-8 lg:py-2 lg:first:border-l-0 lg:first:pl-0"
              data-reveal
              style={delay(i * 90)}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-accent">{s.index}</span>
                <span className="label">{s.duration}</span>
              </div>
              <h3 className="mt-10 text-3xl font-semibold tracking-[-0.035em]">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-muted">{s.body}</p>
              {!compact && (
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {s.outputs.map((o) => (
                    <li key={o} className="flex items-center gap-2 text-[15px]">
                      <span className="h-1 w-1 rounded-full bg-ink" aria-hidden="true" />
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Engagement models                                                   */
/* ------------------------------------------------------------------ */
export function EngagementSection() {
  return (
    <section className="border-t border-line bg-paper-sunk/60 py-24 lg:py-36" aria-labelledby="engage-title">
      <div className="shell">
        <SectionHeading
          id="engage-title"
          label="Ways to work together"
          title={
            <>
              Start small. <span className="serif-accent">Scale when it&apos;s working.</span>
            </>
          }
          intro="Three engagement models, each with a written scope and estimate before you commit. Every one of them can grow into the next."
        />
        <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <article
              key={m.title}
              className={cn(
                "flex flex-col rounded-3xl border p-8 lg:p-10",
                m.highlight ? "border-ink bg-ink text-paper" : "border-line bg-paper",
              )}
              data-reveal
              style={delay(i * 90)}
            >
              <p className={cn("label", m.highlight && "text-paper/55")}>{m.duration}</p>
              <h3 className="mt-8 text-3xl font-semibold tracking-[-0.035em]">{m.title}</h3>
              <p className={cn("mt-4 flex-1 leading-relaxed", m.highlight ? "text-paper/70" : "text-ink-muted")}>{m.body}</p>
              <p className={cn("mt-8 border-t pt-5 text-[15px]", m.highlight ? "border-line-dark text-paper" : "border-line")}>
                {m.best}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
export function FaqSection({ items = faqs }: { items?: typeof faqs }) {
  return (
    <section className="py-24 lg:py-36" aria-labelledby="faq-title">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label" data-reveal>
            FAQ
          </p>
          <h2 id="faq-title" className="mt-6 text-display-sm font-semibold" data-reveal>
            Questions buyers ask us first.
          </h2>
          <p className="mt-6 text-ink-muted" data-reveal>
            Something else on your mind?{" "}
            <a href={mailto(site.email, "Question for Mirasynt")} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent">
              Ask us directly.
            </a>
          </p>
        </div>
        <div className="border-t border-ink lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="faq group border-b border-line" data-reveal>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium tracking-[-0.02em] transition-colors hover:text-accent">
                {f.q}
                <Plus className="faq-icon h-5 w-5 shrink-0 transition-transform duration-300" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-7 leading-relaxed text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                         */
/* ------------------------------------------------------------------ */
export function CtaBand({
  title = (
    <>
      Have something
      <br />
      to <span className="serif-accent">build?</span>
    </>
  ),
  body = "Tell us what you're working on. We reply within one business day with next steps — usually a short call and a written plan.",
  primary = { label: "Start a project", href: "/contact" },
}: {
  title?: React.ReactNode;
  body?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="bg-paper py-6 lg:py-10">
      <div className="shell">
        <div className="grid-ink relative overflow-hidden rounded-[2rem] bg-accent px-7 py-16 text-paper sm:px-12 lg:px-20 lg:py-28" data-reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <h2 className="text-display-lg font-semibold lg:col-span-7">{title}</h2>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-paper/80">{body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={primary.href} variant="inverse">
                  {primary.label}
                </Button>
                <Button href={`mailto:${site.email}`} variant="ghost-inverse" arrow={false}>
                  {site.email}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
