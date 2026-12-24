import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PulseDot } from "@/components/brand/logo";
import { CtaFinale, PageHero } from "@/components/sections/shared";
import { featuredRole, hiringSteps, perks, roles, teams } from "@/data/roles";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join Mirasynt from day one. ${roles.length} open roles across engineering, design, cloud, AI and growth: remote-first, with real ownership.`,
  alternates: { canonical: "/careers" },
};

const applyBody = (role: string) =>
  `Hi Mirasynt team,\n\nI'd like to apply for the ${role} role.\n\nLinks (CV / portfolio / GitHub / LinkedIn):\n\nA little about me:\n\n`;
const general = mailto(site.email, "General application", applyBody("(tell us which)"));

export default function CareersPage() {
  return (
    <>
      <PageHero
        kicker={
          <span className="inline-flex items-center gap-3">
            <PulseDot />
            {roles.length} open roles
          </span>
        }
        title="Build the company you'd want to work at"
        intro="We're assembling Mirasynt's founding team. Remote-first, flexible engagement, direct client contact and the kind of ownership you only get by joining early."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#roles">See open roles</Button>
          <Button href={general} variant="ghost">
            Send a general application
          </Button>
        </div>
      </PageHero>

      <section className="day py-20 lg:py-28" aria-labelledby="featured-title">
        <div className="shell">
          <article className="grain relative grid gap-12 overflow-hidden rounded-[32px] bg-midnight p-8 text-star sm:p-12 lg:grid-cols-12 lg:p-16">
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-star-glow opacity-60 blur-3xl" aria-hidden="true" />
            <div className="relative lg:col-span-7">
              <p className="text-flare">Priority role, growth team</p>
              <h2 id="featured-title" className="mt-6 text-d-2">
                {featuredRole.title}
              </h2>
              <p className="mt-6 max-w-xl text-lead text-star-muted">{featuredRole.summary}</p>
              <div className="mt-10">
                <Button href={mailto(site.email, `Application: ${featuredRole.title}`, applyBody(featuredRole.title))}>Apply for this role</Button>
              </div>
            </div>
            <div className="relative lg:col-span-5">
              <h3 className="font-sans text-lg font-medium">What you&apos;ll need</h3>
              <ul className="mt-5 border-t border-star/15">
                {featuredRole.requirements.map((r) => (
                  <li key={r} className="border-b border-star/15 py-4 text-star/90">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section id="roles" className="day pb-24 lg:pb-36" aria-labelledby="roles-title">
        <div className="shell">
          <h2 id="roles-title" className="text-d-2">
            {roles.length} roles across {teams.length} teams
          </h2>
          <p className="mt-6 max-w-xl text-lead text-night-muted">Full-time, part-time or project-based. Pick a role to start an application by email.</p>
          <div className="mt-14 border-t border-night">
            {teams.map((team) => {
              const list = roles.filter((r) => r.team === team.id);
              return (
                <div key={team.id} className="grid gap-6 border-b border-night/15 py-10 lg:grid-cols-12">
                  <h3 className="flex items-baseline gap-3 font-display text-d-4 lg:col-span-4">
                    {team.title}
                    <span className="font-sans text-base text-night-muted">{list.length}</span>
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
                    {list.map((r) => (
                      <li key={r.title}>
                        <a
                          href={mailto(site.email, `Application: ${r.title}`, applyBody(r.title))}
                          className="group flex items-center justify-between rounded-xl bg-white/60 px-5 py-4 transition-colors hover:bg-midnight hover:text-white"
                        >
                          <span className="flex items-center gap-3">
                            {r.featured && <span className="h-2 w-2 rounded-full bg-mira" aria-label="Priority role" />}
                            {r.title}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-mira transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-10 text-night-muted">
            Don&apos;t see your role?{" "}
            <a href={general} className="text-night underline decoration-mira decoration-2 underline-offset-4">
              Send us your profile anyway
            </a>
            .
          </p>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-midnight py-24 lg:py-36" aria-labelledby="perks-title">
        <div className="shell">
          <h2 id="perks-title" className="text-d-2">
            Joining early is an advantage
          </h2>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-star/10 bg-star/10 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <li key={p.title} className="bg-midnight p-7 lg:p-8">
                <h3 className="font-sans text-lg font-medium">{p.title}</h3>
                <p className="mt-2 text-star-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="day py-24 lg:py-36" aria-labelledby="hiring-title">
        <div className="shell">
          <h2 id="hiring-title" className="text-d-2">
            Four steps, no marathon interviews
          </h2>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="rounded-[24px] bg-white/70 p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight font-display text-xs text-white">{i + 1}</span>
                <h3 className="mt-8 font-sans text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-night-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaFinale
        title="Ready to build with us?"
        body="Send your CV, portfolio or GitHub and the role you're interested in. Every application gets a reply."
        primary={{ label: "Apply now", href: general }}
      />
    </>
  );
}
