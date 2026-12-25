import type { Metadata } from "next";
import { PageTop } from "@/components/sections/page-top";
import { Closing } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";
import { featuredRole, hiringSteps, perks, roles, teams } from "@/data/roles";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join Mirasynt early. ${roles.length} open roles across engineering, design, cloud, AI and growth: remote-first, with real ownership.`,
  alternates: { canonical: "/careers" },
};

const applyBody = (role: string) =>
  `Hi Mirasynt team,\n\nI'd like to apply for the ${role} role.\n\nLinks (CV, portfolio, GitHub or LinkedIn):\n\nA little about me:\n\n`;
const apply = (role: string) => mailto(site.email, `Application: ${role}`, applyBody(role));
const general = mailto(site.email, "General application", applyBody("(tell us which)"));

export default function CareersPage() {
  return (
    <>
      <PageTop
        title="Join while we are still small"
        intro="We are hiring Mirasynt's founding team. The work is remote and flexible, and you deal directly with the people who use what you build."
        shot="careers"
        tint="wine"
      >
        <Button href="#roles">See open roles</Button>
      </PageTop>

      <section className="on-light bg-[#EBDDEE] py-20 text-plum lg:py-28" aria-labelledby="featured-title">
        <div className="shell grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg font-bold">Priority role</p>
            <h2 id="featured-title" className="mt-2 text-d-2">{featuredRole.title}</h2>
            <p className="mt-5 max-w-xl text-lead">{featuredRole.summary}</p>
            <div className="mt-8"><Button href={apply(featuredRole.title)} look="plum">Apply for this role</Button></div>
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-d-3">What you bring</h3>
            <ul className="mt-5">
              {featuredRole.requirements.map((r) => (
                <li key={r} className="border-t border-plum/35 py-4 text-lg last:border-b">{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="roles" className="on-light bg-white py-20 lg:py-32" aria-labelledby="roles-title">
        <div className="shell">
          <h2 id="roles-title" className="text-d-2">Open roles by team</h2>
          <p className="mt-5 max-w-xl text-lead text-ink-soft">Full-time, part-time or by project. Choose a role and your email app opens with the application started.</p>
          <div className="mt-12 lg:mt-16">
            {teams.map((team) => {
              const list = roles.filter((r) => r.team === team.id);
              return (
                <div key={team.id} id={team.id} className="grid gap-x-10 gap-y-6 border-t border-plum/35 py-8 last:border-b lg:grid-cols-12">
                  <h3 className="text-d-3 lg:col-span-4">{team.title}</h3>
                  <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-8">
                    {list.map((r) => (
                      <li key={r.title}>
                        <a href={apply(r.title)} className="block py-2.5 text-lg decoration-2 underline-offset-4 hover:underline lg:text-xl">{r.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-10 text-lg">
            Don&apos;t see your role? <a href={general} className="text-link">Send us your profile anyway</a>.
          </p>
        </div>
      </section>

      <section className="bg-plum py-20 text-white lg:py-32" aria-labelledby="perks-title">
        <div className="shell">
          <h2 id="perks-title" className="max-w-[16ch] text-d-2">What you get by joining early</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {perks.map((p) => (
              <div key={p.title} className="border-t border-white/35 pt-5">
                <dt className="text-xl font-bold tracking-tight">{p.title}</dt>
                <dd className="mt-1.5 text-lg text-lilac">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="hiring-title">
        <div className="shell">
          <h2 id="hiring-title" className="text-d-2">How we hire</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-plum pt-5">
                <h3 className="text-d-3">{i + 1}. {s.title}</h3>
                <p className="mt-2.5 text-lg">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Closing
        title="Send us your profile"
        body="Send your CV, portfolio or GitHub and the role you are interested in. Every application gets a reply."
        action={{ label: "Send your profile", href: general }}
      />
    </>
  );
}
