import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { Convergence } from "@/components/sections/convergence";
import {
  CtaBand,
  EngagementSection,
  FaqSection,
  Lines,
  PracticesIndex,
  PrinciplesSection,
  ProcessSection,
  StackMarquee,
} from "@/components/sections/blocks";
import { faqs } from "@/data/content";
import { featuredRole, roles } from "@/data/roles";
import { services } from "@/data/services";
import { site } from "@/data/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />

      {/* ------------------------------------------------------------ */}
      {/* Hero                                                          */}
      {/* ------------------------------------------------------------ */}
      <section className="grid-paper relative overflow-hidden pt-28 lg:pt-36" aria-labelledby="hero-title">
        <div className="shell">
          <div className="fade-in flex flex-wrap items-center justify-between gap-4">
            <p className="label">Software studio · Design · Engineering · Cloud · AI</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-paper-raised px-4 py-2 text-sm transition-colors hover:border-ink"
            >
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
              Open for new projects
            </Link>
          </div>

          <h1 id="hero-title" className="rise mt-10 text-display-xl font-semibold lg:mt-14">
            <Lines
              lines={[
                "Software,",
                "built to work",
                <span key="accent" className="serif-accent pr-[0.06em] text-accent">
                  as one.
                </span>,
              ]}
            />
          </h1>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <p
              className="fade-in max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl lg:col-span-6"
              style={{ "--d": "450ms" } as React.CSSProperties}
            >
              Mirasynt designs, builds and runs digital products — web, mobile, cloud and AI —
              as <span className="text-ink">one senior team</span>, from the first workshop to production
              and beyond.
            </p>
            <div
              className="fade-in flex flex-wrap gap-3 lg:col-span-6 lg:justify-end"
              style={{ "--d": "600ms" } as React.CSSProperties}
            >
              <Button href="/contact">Start a project</Button>
              <Button href="/services" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
        </div>

        <div className="shell mt-16 lg:mt-20">
          <div className="rounded-t-[2rem] border border-b-0 border-line bg-paper-raised/70 px-4 pb-6 pt-8 backdrop-blur-sm sm:px-8 lg:px-12 lg:pt-12">
            <div className="mb-6 flex items-center justify-between">
              <p className="label">fig. 01 — how we&apos;re built</p>
              <p className="label hidden sm:block">8 disciplines → 1 product</p>
            </div>
            <Convergence />
          </div>
        </div>
      </section>

      <StackMarquee />

      {/* ------------------------------------------------------------ */}
      {/* Services                                                      */}
      {/* ------------------------------------------------------------ */}
      <section className="py-24 lg:py-36" aria-labelledby="services-title">
        <div className="shell">
          <SectionHeading
            id="services-title"
            label="What we do"
            title={
              <>
                Four practices. {services.length} services.{" "}
                <span className="serif-accent">One accountable team.</span>
              </>
            }
            intro="Hire us for one thing or for everything. Either way, the same people own the outcome — strategy, design, code and the infrastructure it runs on."
          />
          <div className="mt-16 lg:mt-24">
            <PracticesIndex />
          </div>
          <div className="mt-10" data-reveal>
            <Button href="/services" variant="secondary">
              All services in detail
            </Button>
          </div>
        </div>
      </section>

      <PrinciplesSection />

      <ProcessSection />

      <EngagementSection />

      {/* ------------------------------------------------------------ */}
      {/* Honest note: why a new studio                                 */}
      {/* ------------------------------------------------------------ */}
      <section className="py-24 lg:py-36" aria-labelledby="early-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label" data-reveal>
              An honest note
            </p>
            <h2 id="early-title" className="mt-6 text-display-md font-semibold" data-reveal>
              We&apos;re new. <span className="serif-accent">That&apos;s the point.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-muted lg:col-span-6 lg:col-start-7" data-reveal>
            <p>
              Mirasynt is a young company, and we won&apos;t pretend otherwise with borrowed logos or
              inflated numbers. What you get instead is the thing big agencies can&apos;t offer:{" "}
              <span className="text-ink">our founders, hands-on, on your project.</span>
            </p>
            <p>
              Early clients get senior attention, fast decisions and a team that has everything to prove.
              If you&apos;d rather see how we work before committing, start with a fixed-scope discovery
              sprint — it&apos;s built for exactly that.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="secondary">
                About Mirasynt
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Careers teaser                                                */}
      {/* ------------------------------------------------------------ */}
      <section className="border-t border-line py-24 lg:py-32" aria-labelledby="careers-title">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label" data-reveal>
                Careers
              </p>
              <h2 id="careers-title" className="mt-6 text-display-md font-semibold" data-reveal>
                {roles.length} open roles. <span className="serif-accent">Join from day one.</span>
              </h2>
            </div>
            <p className="text-lg text-ink-muted lg:col-span-5" data-reveal>
              Remote-first, flexible engagement and real ownership. We&apos;re building the founding team
              now.
            </p>
          </div>

          <Link
            href="/careers"
            className="group mt-14 flex flex-col gap-6 rounded-3xl border border-ink p-8 transition-colors hover:bg-ink hover:text-paper sm:flex-row sm:items-center sm:justify-between lg:p-10"
            data-reveal
          >
            <div>
              <p className="label text-signal">Priority role</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{featuredRole.title}</p>
              <p className="mt-2 max-w-xl text-ink-muted transition-colors group-hover:text-paper/65">
                {featuredRole.summary}
              </p>
            </div>
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-current">
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>

          <ul className="mt-6 flex flex-wrap gap-2" data-reveal aria-label="Other open roles">
            {roles
              .filter((r) => !r.featured)
              .slice(0, 14)
              .map((r) => (
                <li key={r.title} className="rounded-full border border-line px-4 py-2 text-sm text-ink-muted">
                  {r.title}
                </li>
              ))}
            <li>
              <Link href="/careers" className="inline-flex rounded-full bg-ink px-4 py-2 text-sm text-paper hover:bg-accent">
                +{roles.length - 15} more
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <FaqSection />

      <CtaBand />
    </>
  );
}
