import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Convergence } from "@/components/sections/convergence";
import { CtaBand, Lines, PageHero, PrinciplesSection } from "@/components/sections/blocks";
import { practices, services } from "@/data/services";
import { roles } from "@/data/roles";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mirasynt is a software studio built on one idea: products work best when every discipline works as one team. Learn who we are and what we stand for.",
  alternates: { canonical: "/about" },
};

const facts = [
  { value: String(practices.length), label: "Practices" },
  { value: String(services.length), label: "Services" },
  { value: String(roles.length), label: "Open roles" },
  { value: "1", label: "Team" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Mirasynt"
        title={
          <Lines
            lines={[
              "We exist because",
              "great software is",
              <span key="a" className="serif-accent text-accent">
                a team sport.
              </span>,
            ]}
          />
        }
        intro="Mirasynt is a software studio for companies that want one accountable partner — not a chain of vendors — for designing, building and running their products."
      />

      <section className="py-24 lg:py-36" aria-labelledby="story-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label" data-reveal>
              Our story
            </p>
          </div>
          <div className="space-y-8 lg:col-span-8">
            <h2 id="story-title" className="text-display-sm font-semibold" data-reveal>
              Too many good ideas die in the gaps between teams.
            </h2>
            <div className="grid gap-8 text-lg leading-relaxed text-ink-muted md:grid-cols-2" data-reveal>
              <p>
                Designers hand off to developers who&apos;ve never met the users. Developers hand off to
                an ops team that&apos;s never seen the code. Agencies hand off to clients who
                inherit something nobody can maintain.
              </p>
              <p>
                We started Mirasynt to remove those seams. Strategy, design, engineering, cloud and AI
                sit in one team, share one plan and own one outcome:{" "}
                <span className="text-ink">your product working, in production, for real users.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-raised py-20 lg:py-28" aria-labelledby="name-title">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="label" data-reveal>
                The name
              </p>
              <h2 id="name-title" className="mt-6 text-display-md font-semibold" data-reveal>
                Mira <span className="text-ink-faint">+</span> synt
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted" data-reveal>
                <span className="text-ink">Mira</span> — to look closely, with wonder.{" "}
                <span className="text-ink">Synt</span> — from synthesis, many parts becoming one. Our name
                is our method: look closely at the problem, then bring every discipline together to solve
                it.
              </p>
            </div>
            <div className="lg:col-span-7" data-reveal>
              <Convergence />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28" aria-label="Mirasynt at a glance">
        <div className="shell">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-paper p-8 lg:p-10" data-reveal>
                <dt className="label">{f.label}</dt>
                <dd className="mt-6 text-display-md font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PrinciplesSection label="What we stand for" />

      <section className="py-24 lg:py-36" aria-labelledby="where-title">
        <div className="shell">
          <SectionHeading
            id="where-title"
            label="Where we work"
            title={
              <>
                Based in India. <span className="serif-accent">Working worldwide.</span>
              </>
            }
            intro="Remote-first by design, with hours of overlap for teams in Europe, the Middle East, Asia-Pacific and the Americas."
          />
          <div className="mt-12 flex flex-wrap gap-3 lg:ml-[25%]" data-reveal>
            <Button href="/contact">Work with us</Button>
            <Button href="/careers" variant="secondary">
              Join the team
            </Button>
            <Button href={`mailto:${site.email}`} variant="secondary" arrow={false}>
              {site.email}
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
