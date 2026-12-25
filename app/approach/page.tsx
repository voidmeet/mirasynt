import type { Metadata } from "next";
import { TableTop } from "@/components/blocks/table-top";
import { Closing, Engagement, Faq, Principles, Process } from "@/components/sections/shared";
import { Rise } from "@/components/ui/scroll";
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
      <TableTop
        title="You always know where it stands"
        intro="A fixed rhythm, progress you can open in a browser, and standards that hold when deadlines get close."
        picture="clock"
      >
        <Button href="/contact">Start a project</Button>
      </TableTop>

      <Process />

      <section className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="rhythm-title">
        <Rise color="#fff" />
        <div className="shell">
          <h2 id="rhythm-title" className="max-w-[18ch] text-d-2">You will never need to ask how it is going</h2>
          <dl className="mt-12 lg:mt-16">
            {rhythm.map((r) => (
              <div key={r.when} className="grid gap-2 border-t-2 border-plum py-7 last:border-b-2 md:grid-cols-12 lg:py-9">
                <dt className="text-d-3 font-bold md:col-span-5">{r.when}</dt>
                <dd className="max-w-xl text-lg md:col-span-7 lg:text-xl">{r.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="risen surface-forest surface pb-28 pt-20 text-white lg:pb-52 lg:pt-32" aria-labelledby="quality-title">
        <Rise color="#126149" />
        <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="quality-title" className="text-d-2">On every project</h2>
            <p className="mt-5 max-w-sm text-lead">Whatever the size, and however close the deadline.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {qualityStandards.map((q) => (
              <div key={q.title}>
                <dt className="text-2xl font-bold tracking-tight text-pista">{q.title}</dt>
                <dd className="mt-1.5 max-w-sm text-lg">{q.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Engagement />
      <Principles />
      <Faq />
      <Closing />
    </>
  );
}
