import type { Metadata } from "next";
import { Deliverables } from "@/components/sections/deliverables";
import { PageTop } from "@/components/sections/page-top";
import { Closing, Engagement, Faq, Process } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";
import { qualityStandards } from "@/data/content";

export const metadata: Metadata = {
  title: "Approach",
  description: "How Mirasynt delivers: discovery, tested design, two-week sprints with live demos and a clean launch, with the same quality standards on every project.",
  alternates: { canonical: "/approach" },
};

const rhythm = [
  { when: "Every day", what: "A short written update in your Slack or Teams: what moved and what is blocked." },
  { when: "Every week", what: "A 30-minute check-in with your delivery lead on priorities and risks." },
  { when: "Every two weeks", what: "A live demo of working software, then planning for the next sprint." },
  { when: "Every month", what: "A written summary: progress, spend against estimate, and what is next." },
];

export default function ApproachPage() {
  return (
    <>
      <PageTop
        title="You always know where it stands"
        intro="A fixed rhythm of updates, working software you can open at any time, and standards that hold when deadlines get close."
        shot="approach"
      >
        <Button href="/contact">Discuss your project</Button>
      </PageTop>

      <Process />

      <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="rhythm-title">
        <div className="shell">
          <h2 id="rhythm-title" className="max-w-[18ch] text-d-2">How we keep you informed</h2>
          <dl className="mt-12 lg:mt-16">
            {rhythm.map((r) => (
              <div key={r.when} className="grid gap-2 border-t border-plum/35 py-6 last:border-b md:grid-cols-12">
                <dt className="text-d-3 font-bold md:col-span-5">{r.when}</dt>
                <dd className="max-w-xl text-lg md:col-span-7 lg:text-xl">{r.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-indigo py-20 text-white lg:py-32" aria-labelledby="quality-title">
        <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="quality-title" className="text-d-2">Quality standards</h2>
            <p className="mt-5 max-w-sm text-lead">The same on every project, whatever its size and however close the deadline.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {qualityStandards.map((q) => (
              <div key={q.title} className="border-t border-white/35 pt-5">
                <dt className="text-xl font-bold tracking-tight">{q.title}</dt>
                <dd className="mt-1.5 max-w-sm text-lg text-lilac">{q.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Deliverables />
      <Engagement />
      <Faq />
      <Closing />
    </>
  );
}
