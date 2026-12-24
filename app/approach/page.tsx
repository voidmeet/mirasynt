import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { EngagementPicker, PrinciplesReveal, ProcessTrack } from "@/components/home/scenes";
import { CtaFinale, FaqSection, PageHero } from "@/components/sections/shared";
import { qualityStandards } from "@/data/content";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How Mirasynt delivers: discovery, tested design, two-week build sprints with live demos and a clean launch, with quality standards on every project.",
  alternates: { canonical: "/approach" },
};

const rituals = [
  { when: "Daily", what: "A short written update in your Slack or Teams: what moved, what's blocked." },
  { when: "Weekly", what: "A 30-minute check-in with your delivery lead on priorities and risks." },
  { when: "Every two weeks", what: "A live demo of working software on staging, then planning for the next sprint." },
  { when: "Monthly", what: "A written summary of progress, spend against estimate and what's next." },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        title="Predictable delivery is a design choice"
        intro="We don't rely on heroics. A fixed rhythm, visible progress and engineering standards that don't bend under deadlines, so you always know where your project stands."
      >
        <Button href="/contact">Book an intro call</Button>
      </PageHero>

      <ProcessTrack />

      <section className="day py-24 lg:py-36" aria-labelledby="rituals-title">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="rituals-title" className="text-d-2">
              You&apos;ll never need to ask how it&apos;s going
            </h2>
            <p className="mt-6 max-w-md text-lead text-night-muted">A light, fixed cadence of updates and demos, in the tools your team already uses.</p>
          </div>
          <dl className="border-t border-night lg:col-span-7">
            {rituals.map((r) => (
              <div key={r.when} className="grid gap-2 border-b border-night/15 py-7 sm:grid-cols-12 sm:gap-6">
                <dt className="font-display text-lg sm:col-span-4">{r.when}</dt>
                <dd className="text-lg text-night-muted sm:col-span-8">{r.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-midnight py-24 lg:py-36" aria-labelledby="quality-title">
        <div className="shell">
          <h2 id="quality-title" className="max-w-[24ch] text-d-2">
            Quality isn&apos;t a phase. It&apos;s the default.
          </h2>
          <p className="mt-6 max-w-xl text-lead text-star-muted">Non-negotiable on every project, whatever the size or deadline.</p>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-star/10 bg-star/10 sm:grid-cols-2 lg:grid-cols-3">
            {qualityStandards.map((q) => (
              <li key={q.title} className="bg-midnight p-8 lg:p-10">
                <span className="block h-3 w-3 rounded-full bg-mira shadow-[0_0_18px_4px_rgba(255,77,46,0.5)]" aria-hidden="true" />
                <h3 className="mt-8 font-sans text-xl font-medium">{q.title}</h3>
                <p className="mt-3 text-star-muted">{q.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EngagementPicker />
      <PrinciplesReveal />
      <FaqSection />
      <CtaFinale />
    </>
  );
}
