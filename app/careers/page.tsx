import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand, Lines, PageHero } from "@/components/sections/blocks";
import { featuredRole, hiringSteps, perks, roles, teams } from "@/data/roles";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join Mirasynt from day one. ${roles.length} open roles across engineering, design, cloud, AI and growth — remote-first with real ownership.`,
  alternates: { canonical: "/careers" },
};

const applyBody = (role: string) =>
  `Hi Mirasynt team,\n\nI'd like to apply for the ${role} role.\n\nLinks (CV / portfolio / GitHub / LinkedIn):\n\nA little about me:\n\n`;

export default function CareersPage() {
  return (
    <>
      <PageHero
        label={`Careers · ${roles.length} open roles`}
        title={
          <Lines
            lines={[
              "Build the company",
              <span key="a">
                you&apos;d <span className="serif-accent text-accent">want to work at.</span>
              </span>,
            ]}
          />
        }
        intro="We're assembling Mirasynt's founding team. Remote-first, flexible engagement, direct client contact and the kind of ownership you only get by joining early."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#roles">See open roles</Button>
          <Button href={mailto(site.email, "General application", applyBody("(tell us which)"))} variant="secondary">
            Send a general application
          </Button>
        </div>
      </PageHero>

      {/* Featured role */}
      <section className="py-20 lg:py-28" aria-labelledby="featured-title">
        <div className="shell">
          <article className="grid-ink relative overflow-hidden rounded-[2rem] bg-ink p-8 text-paper sm:p-12 lg:p-16" data-reveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-signal/40 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
                  Priority role · Growth
                </p>
                <h2 id="featured-title" className="mt-8 text-display-md font-semibold">
                  {featuredRole.title}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">{featuredRole.summary}</p>
                <div className="mt-10">
                  <Button
                    href={mailto(site.email, `Application: ${featuredRole.title}`, applyBody(featuredRole.title))}
                    variant="inverse"
                  >
                    Apply for this role
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="label text-paper/50">What you&apos;ll need</p>
                <ul className="mt-6 border-t border-line-dark">
                  {featuredRole.requirements.map((r) => (
                    <li key={r} className="border-b border-line-dark py-4 text-paper/85">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* All roles */}
      <section id="roles" className="pb-24 lg:pb-36" aria-labelledby="roles-title">
        <div className="shell">
          <SectionHeading
            id="roles-title"
            label="Open roles"
            title={
              <>
                {roles.length} roles across {teams.length} teams.
              </>
            }
            intro="Full-time, part-time or project-based. Click any role to start an application by email."
          />
          <div className="mt-16 border-t border-ink lg:mt-20">
            {teams.map((team) => {
              const list = roles.filter((r) => r.team === team.id);
              return (
                <div key={team.id} className="grid gap-6 border-b border-line py-10 lg:grid-cols-12" data-reveal>
                  <h3 className="flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.03em] lg:col-span-4">
                    {team.title}
                    <span className="font-mono text-sm font-normal text-ink-faint">{list.length}</span>
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
                    {list.map((r) => (
                      <li key={r.title}>
                        <a
                          href={mailto(site.email, `Application: ${r.title}`, applyBody(r.title))}
                          className="group flex items-center justify-between rounded-xl border border-transparent px-4 py-3 transition-colors hover:border-line hover:bg-paper-raised"
                        >
                          <span className="flex items-center gap-3">
                            {r.featured && <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-label="Priority role" />}
                            {r.title}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-10 text-ink-muted" data-reveal>
            Don&apos;t see your exact role?{" "}
            <a
              href={mailto(site.email, "General application", applyBody("(tell us which)"))}
              className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent"
            >
              Send us your profile anyway.
            </a>
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="border-t border-line bg-paper-sunk/60 py-24 lg:py-36" aria-labelledby="perks-title">
        <div className="shell">
          <SectionHeading
            id="perks-title"
            label="Why join"
            title={
              <>
                Early is <span className="serif-accent">an advantage.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {perks.map((p, i) => (
              <div key={p.title} className="bg-paper p-7 lg:p-8" data-reveal style={{ "--reveal-delay": `${(i % 4) * 60}ms` } as React.CSSProperties}>
                <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-ink-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section className="py-24 lg:py-36" aria-labelledby="hiring-title">
        <div className="shell">
          <SectionHeading id="hiring-title" label="Hiring process" title="Four steps. No marathon interviews." />
          <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-line p-7" data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Ready to build
            <br />
            <span className="serif-accent">with us?</span>
          </>
        }
        body="Send your CV, portfolio or GitHub and the role you're interested in. Every application gets a reply."
        primary={{ label: "Apply now", href: mailto(site.email, "General application", applyBody("(tell us which)")) }}
      />
    </>
  );
}
