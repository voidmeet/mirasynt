import Link from "next/link";
import { Render } from "@/components/blocks/render";
import { Solutions } from "@/components/home/solutions";
import { Stage } from "@/components/home/stage";
import { Closing, Engagement, Faq, Principles, Process } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";
import { Rise } from "@/components/ui/scroll";
import { JsonLd } from "@/components/ui/json-ld";
import { faqs } from "@/data/content";
import { roles, teams } from "@/data/roles";
import { site } from "@/data/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url };
const shown = ["design", "growth", "ai", "platform"];

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />
      <Stage />
      <Solutions />
      <Process />
      <Engagement />
      <Principles
        title="We are new, and that works in your favour"
        intro="No borrowed logos and no inflated numbers. What you get instead is a team that works with you directly, founders included."
      />

      <section className="risen on-light bg-pista pb-28 pt-20 text-plum lg:pb-52 lg:pt-32" aria-labelledby="gap-title">
        <Rise color="#C9E265" />
        <div className="shell">
          <h2 id="gap-title" className="max-w-[14ch] text-d-2">There is a gap here shaped like you</h2>
          <ul data-lift className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
            {teams.filter((t) => shown.includes(t.id)).map((t) => (
              <li key={t.id}>
                <Link href={`/careers#${t.id}`} className="group block">
                  <Render name={`team-${t.id}`} className="aspect-[5/4]" sizes="(min-width: 1024px) 24vw, 48vw" />
                  <span className="mt-4 block text-xl font-bold leading-tight group-hover:underline lg:text-2xl">{t.title}</span>
                  <span className="mt-0.5 block">{roles.filter((r) => r.team === t.id).length} open roles</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12"><Button href="/careers" look="plum">See all {roles.length} open roles</Button></div>
        </div>
      </section>

      <Faq />
      <Closing />
    </>
  );
}
