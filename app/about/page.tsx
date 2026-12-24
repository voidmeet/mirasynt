import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/brand/logo";
import { PrinciplesReveal } from "@/components/home/scenes";
import { CtaFinale, PageHero } from "@/components/sections/shared";
import { practices, services } from "@/data/services";
import { roles } from "@/data/roles";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mirasynt is a software studio built on one idea: products work best when every discipline works as one team. Who we are, what the name means and what we stand for.",
  alternates: { canonical: "/about" },
};

const facts = [
  { value: String(practices.length), label: "practices" },
  { value: String(services.length), label: "services" },
  { value: String(roles.length), label: "open roles" },
  { value: "1", label: "team" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Great software is a team sport"
        intro="Mirasynt is a software studio for companies that want one accountable partner, not a chain of vendors, to design, build and run their products."
      />

      <section className="day py-24 lg:py-36" aria-labelledby="story-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <h2 id="story-title" className="text-d-2 lg:col-span-5">
            Good ideas die in the gaps between teams
          </h2>
          <div className="grid gap-8 text-lg leading-relaxed text-night-muted md:grid-cols-2 lg:col-span-7">
            <p>
              Designers hand off to developers who&apos;ve never met the users. Developers hand off to an operations team
              that&apos;s never seen the code. Agencies hand off to clients who inherit something nobody can maintain.
            </p>
            <p>
              We started Mirasynt to remove those seams. Strategy, design, engineering, cloud and AI sit in one team, share one
              plan and own one outcome: <span className="text-night">your product working, in production, for real users.</span>
            </p>
          </div>
        </div>
      </section>

      {/* The name */}
      <section className="grain relative overflow-hidden bg-midnight py-24 lg:py-36" aria-labelledby="name-title">
        <div className="pointer-events-none absolute right-[-10rem] top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 animate-pulse rounded-full bg-star-glow opacity-70 blur-2xl" aria-hidden="true" />
        <div className="shell relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 id="name-title" className="text-d-2">
              What&apos;s in the name
            </h2>
            <dl className="mt-10 space-y-8">
              <div>
                <dt className="font-display text-d-4 text-flare">Mira</dt>
                <dd className="mt-2 max-w-md text-lg text-star-muted">
                  Latin for &ldquo;wonderful&rdquo;, and the name of a red giant star that pulses, brightening and dimming over
                  the year. It&apos;s the star-dot on our i.
                </dd>
              </div>
              <div>
                <dt className="font-display text-d-4 text-flare">synt</dt>
                <dd className="mt-2 max-w-md text-lg text-star-muted">From synthesis: separate parts combined into one whole. It&apos;s how we work.</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-6">
            <Wordmark className="h-auto w-full text-star" />
          </div>
        </div>
      </section>

      <section className="day py-20 lg:py-28" aria-label="Mirasynt at a glance">
        <div className="shell">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse rounded-[24px] bg-white/70 p-8">
                <dt className="mt-3 text-night-muted">{f.label}</dt>
                <dd className="font-display text-d-2">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PrinciplesReveal />

      <section className="day py-24 lg:py-32" aria-labelledby="where-title">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="where-title" className="text-d-2">
              Based in India, working worldwide
            </h2>
            <p className="mt-6 max-w-xl text-lead text-night-muted">
              Remote-first by design, with hours of overlap for teams in Europe, the Middle East, Asia-Pacific and the Americas.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button href="/contact" variant="night">
              Work with us
            </Button>
            <Button href="/careers" variant="ghost-night">
              Join the team
            </Button>
            <Button href={`mailto:${site.email}`} variant="ghost-night" arrow={false}>
              {site.email}
            </Button>
          </div>
        </div>
      </section>

      <CtaFinale />
    </>
  );
}
