import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Apply } from "@/components/careers/apply";
import { Rise } from "@/components/ui/scroll";
import { featuredRole, hiringSteps, OPEN_APPLICATION, roles, roleSlug, teams } from "@/data/roles";

type Props = { params: Promise<{ role: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [OPEN_APPLICATION, ...roles.map((r) => roleSlug(r.title))].map((role) => ({ role }));

const find = (slug: string) => roles.find((r) => roleSlug(r.title) === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { role: slug } = await params;
  const role = find(slug);
  return {
    title: role ? `Apply: ${role.title}` : "Send your profile",
    description: role
      ? `Apply for the ${role.title} role at Mirasynt. Remote-first: full-time, part-time or by project.`
      : "Don't see your role? Tell Mirasynt what you do. Remote-first: full-time, part-time or by project.",
    alternates: { canonical: `/careers/${slug}` },
  };
}

export default async function ApplyPage({ params }: Props) {
  const { role: slug } = await params;
  const role = find(slug);
  if (!role && slug !== OPEN_APPLICATION) notFound();
  const team = teams.find((t) => t.id === role?.team);
  return (
    <>
      <Apply role={role?.title} team={team} requirements={role?.title === featuredRole.title ? featuredRole.requirements : undefined} />
      <section className="risen on-light bg-pista pb-28 pt-20 text-plum lg:pb-52 lg:pt-32" aria-labelledby="next-title">
        <Rise color="#C9E265" />
        <div className="shell">
          <h2 id="next-title" className="text-d-2">What happens next</h2>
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
    </>
  );
}
