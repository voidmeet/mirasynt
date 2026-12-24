import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/content";
import { stackMarquee } from "@/data/services";
import { site } from "@/data/site";
import { cn, mailto } from "@/lib/utils";

/** Inner-page hero: midnight, starfield and a CSS star (no WebGL on inner pages). */
export function PageHero({
  title,
  intro,
  children,
  kicker,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  kicker?: React.ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden pb-20 pt-36 lg:pb-28 lg:pt-48">
      <div className="starfield absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-[12rem] -top-[10rem] h-[44rem] w-[44rem] animate-pulse rounded-full bg-star-glow opacity-70 blur-2xl" aria-hidden="true" />
      <div className="shell relative">
        {kicker && <div className="mb-8 text-star-muted">{kicker}</div>}
        <h1 className="max-w-[20ch] text-d-1">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lead text-star-muted">{intro}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** Tech marquee: plain CSS, pauses on hover, decorative copy hidden from screen readers. */
export function StackMarquee({ day = false }: { day?: boolean }) {
  const items = [...stackMarquee, ...stackMarquee];
  return (
    <div
      className={cn(
        "group relative overflow-hidden border-y py-7 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        day ? "day border-night/10" : "border-star/10 bg-midnight",
      )}
    >
      <p className="sr-only">Technologies we work with: {stackMarquee.join(", ")}.</p>
      <div className="flex w-max animate-marquee items-center gap-14 group-hover:[animation-play-state:paused]" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i} className={cn("flex items-center gap-14 whitespace-nowrap font-display text-xl sm:text-2xl", day ? "text-night/70" : "text-star/70")}>
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-mira" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function FaqSection({ items = faqs, day = true }: { items?: typeof faqs; day?: boolean }) {
  return (
    <section className={cn("py-24 lg:py-36", day ? "day" : "bg-midnight")} aria-labelledby="faq-title">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-d-2">
            Questions we hear first
          </h2>
          <p className={cn("mt-6", day ? "text-night-muted" : "text-star-muted")}>
            Something else on your mind?{" "}
            <a href={mailto(site.email, "Question for Mirasynt")} className="underline decoration-mira decoration-2 underline-offset-4">
              Ask us directly
            </a>
            .
          </p>
        </div>
        <div className={cn("border-t lg:col-span-8", day ? "border-night" : "border-star/40")}>
          {items.map((f) => (
            <details key={f.q} className={cn("faq group border-b", day ? "border-night/15" : "border-star/10")}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium transition-colors hover:text-mira">
                {f.q}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mira text-white">
                  <Plus className="faq-icon h-5 w-5 transition-transform duration-300" aria-hidden="true" />
                </span>
              </summary>
              <p className={cn("max-w-2xl pb-7 text-lg leading-relaxed", day ? "text-night-muted" : "text-star-muted")}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing call to action: a big star rising over the horizon. */
export function CtaFinale({
  title = "Have something to build?",
  body = "Tell us what you're working on. We reply within one business day with next steps, usually a short call and a written plan.",
  primary = { label: "Start a project", href: "/contact" },
}: {
  title?: React.ReactNode;
  body?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="grain relative overflow-hidden bg-midnight py-28 lg:py-44">
      <div className="pointer-events-none absolute left-1/2 top-full h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-[30%] animate-pulse rounded-full bg-star-glow blur-md" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-mira/25 to-transparent" aria-hidden="true" />
      <div className="shell relative text-center">
        <h2 className="mx-auto max-w-[18ch] text-d-1">{title}</h2>
        <p className="mx-auto mt-8 max-w-xl text-lead text-star-muted">{body}</p>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button href={primary.href}>{primary.label}</Button>
          <Button href={`mailto:${site.email}`} variant="ghost" arrow={false}>
            {site.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
