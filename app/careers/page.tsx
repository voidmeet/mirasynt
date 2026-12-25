import type { Metadata } from "next";
import { Render } from "@/components/blocks/render";
import { TableTop } from "@/components/blocks/table-top";
import { Closing } from "@/components/sections/shared";
import { Rise } from "@/components/ui/scroll";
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
      <TableTop
        title="There is a gap here shaped like you"
        intro="We are putting together Mirasynt's founding team. The work is remote, flexible, and close to the people who use what you build."
        picture="m"
        gap="ball"
        surface="surface-indigo"
        cue="The role we need first"
      >
        <Button href="#roles">See {roles.length} open roles</Button>
        <p data-gap-say hidden role="status" className="mt-7 text-xl font-bold text-pista">
          That fits. Now find your role below.
        </p>
      </TableTop>

      <section className="risen on-light bg-rose pb-28 pt-20 text-plum lg:pb-52 lg:pt-28" aria-labelledby="featured-title">
        <Rise color="#FF7FB0" />
        <div className="shell grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg font-bold">The role we need first</p>
            <h2 id="featured-title" className="mt-2 text-d-2">{featuredRole.title}</h2>
            <p className="mt-5 max-w-xl text-lead">{featuredRole.summary}</p>
            <div className="mt-8"><Button href={apply(featuredRole.title)} look="plum">Apply for this role</Button></div>
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-d-3">What you bring</h3>
            <ul className="mt-5">
              {featuredRole.requirements.map((r) => (
                <li key={r} className="border-t-2 border-plum py-4 text-lg last:border-b-2">{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="roles" className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="roles-title">
        <Rise color="#fff" />
        <div className="shell">
          <h2 id="roles-title" className="text-d-2">{roles.length} roles in {teams.length} teams</h2>
          <p className="mt-5 max-w-xl text-lead text-ink-soft">Full-time, part-time or by project. Choose a role and your email app opens with the application started.</p>
          <div className="mt-12 lg:mt-16">
            {teams.map((team) => {
              const list = roles.filter((r) => r.team === team.id);
              return (
                <div key={team.id} id={team.id} className="grid gap-x-10 gap-y-6 border-t-2 border-plum py-10 last:border-b-2 lg:grid-cols-12">
                  <div className="flex items-center gap-5 lg:col-span-4 lg:items-start">
                    <Render name={`team-${team.id}`} className="h-24 w-32 shrink-0 lg:h-28 lg:w-36" sizes="160px" />
                    <h3 className="text-d-3 lg:pt-1">{team.title}</h3>
                  </div>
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

      <section className="risen bg-plum pb-28 pt-20 text-white lg:pb-52 lg:pt-32" aria-labelledby="perks-title">
        <Rise color="#35093A" />
        <div className="shell">
          <h2 id="perks-title" className="max-w-[16ch] text-d-2">What you get by joining early</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {perks.map((p) => (
              <div key={p.title}>
                <dt className="text-2xl font-bold tracking-tight text-pista">{p.title}</dt>
                <dd className="mt-1.5 text-lg text-lilac">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="risen on-light bg-pista pb-28 pt-20 text-plum lg:pb-52 lg:pt-32" aria-labelledby="hiring-title">
        <Rise color="#C9E265" />
        <div className="shell">
          <h2 id="hiring-title" className="text-d-2">Four steps to an offer</h2>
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
        title="Drop yourself in"
        body="Send your CV, portfolio or GitHub and the role you are interested in. Every application gets a reply."
        action={{ label: "Send your profile", href: general }}
      />
    </>
  );
}
