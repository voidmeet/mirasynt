import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  CtaBand,
  EngagementSection,
  FaqSection,
  Lines,
  PageHero,
  PrinciplesSection,
  ProcessSection,
} from "@/components/sections/blocks";
import { qualityStandards } from "@/data/content";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How Mirasynt delivers: discovery, tested design, two-week build sprints with live demos, and a clean launch — with quality standards on every project.",
  alternates: { canonical: "/approach" },
};

const rituals = [
  { when: "Daily", what: "Async update in your Slack or Teams channel — what moved, what's blocked." },
  { when: "Weekly", what: "30-minute check-in with your delivery lead on priorities and risks." },
  { when: "Every 2 weeks", what: "Live sprint demo of working software on staging, then planning for the next sprint." },
  { when: "Monthly", what: "Written summary of progress, spend against estimate and the road ahead." },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        label="Approach"
        title={
          <Lines
            lines={[
              "Predictable delivery",
              <span key="a">
                is a <span className="serif-accent text-accent">design choice.</span>
              </span>,
            ]}
          />
        }
        intro="We don't rely on heroics. A fixed rhythm, visible progress and engineering standards that don't bend under deadlines — so you always know where your project stands."
      >
        <Button href="/contact">Book an intro call</Button>
      </PageHero>

      <ProcessSection />

      <section className="border-t border-line bg-paper-sunk/60 py-24 lg:py-36" aria-labelledby="rituals-title">
        <div className="shell">
          <SectionHeading
            id="rituals-title"
            label="Communication"
            title={
              <>
                You&apos;ll never have to ask <span className="serif-accent">&ldquo;how&apos;s it going?&rdquo;</span>
              </>
            }
            intro="A light, fixed cadence of updates and demos, in the tools your team already uses."
          />
          <dl className="mt-16 border-t border-ink lg:mt-24">
            {rituals.map((r) => (
              <div key={r.when} className="grid gap-2 border-b border-line py-7 sm:grid-cols-12 sm:gap-6" data-reveal>
                <dt className="text-2xl font-semibold tracking-[-0.03em] sm:col-span-4 lg:col-span-3">{r.when}</dt>
                <dd className="text-lg text-ink-muted sm:col-span-8 lg:col-span-9">{r.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-24 lg:py-36" aria-labelledby="quality-title">
        <div className="shell">
          <SectionHeading
            id="quality-title"
            label="Engineering standards"
            title={
              <>
                Quality isn&apos;t a phase. <span className="serif-accent">It&apos;s the default.</span>
              </>
            }
            intro="These are non-negotiable on every project, whatever the size or deadline."
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
            {qualityStandards.map((q, i) => (
              <div key={q.title} className="bg-paper p-8 lg:p-10" data-reveal style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
                <span className="block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{q.title}</h3>
                <p className="mt-3 text-ink-muted">{q.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PrinciplesSection label="Principles" />
      <EngagementSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
