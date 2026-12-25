import type { Metadata } from "next";
import { Block } from "@/components/blocks/render";
import { TableTop } from "@/components/blocks/table-top";
import { Wordmark } from "@/components/brand/logo";
import { Closing, Principles } from "@/components/sections/shared";
import { Rise } from "@/components/ui/scroll";
import { Button } from "@/components/ui/button";
import { PIECE_IDS } from "@/lib/blocks/pieces";

export const metadata: Metadata = {
  title: "About",
  description: "Mirasynt is a full-service IT company in India where strategy, design, engineering, cloud and AI work as one team. Who we are and what the name means.",
  alternates: { canonical: "/about" },
};

const letters = "mirasynt".split("");

export default function AboutPage() {
  return (
    <>
      <TableTop
        title="One team, start to finish"
        intro="Mirasynt is a full-service IT company for businesses that want one accountable partner to design, build and run their product, instead of a chain of vendors."
        picture="elephant"
        surface="surface-forest"
      />

      <section className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="story-title">
        <Rise color="#fff" />
        <div className="shell grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 id="story-title" className="text-d-2 lg:col-span-6">Good ideas get lost between teams</h2>
          <div className="max-w-2xl space-y-5 text-lead lg:col-span-6">
            <p>Designers hand over to developers who have never met the users. Developers hand over to an operations team that has never seen the code. The client inherits something nobody can look after.</p>
            <p>We started Mirasynt to close those gaps. Strategy, design, engineering, cloud and AI sit in one team, share one plan and answer for one result.</p>
            <p className="text-d-3 font-bold">We do not count a service as delivered. We count a problem as solved.</p>
          </div>
        </div>
      </section>

      <section className="risen bg-plum pb-28 pt-20 text-white lg:pb-52 lg:pt-32" aria-labelledby="name-title">
        <Rise color="#35093A" />
        <div className="shell">
          <h2 id="name-title" className="text-d-2">What the name means</h2>
          <Wordmark className="mt-12 h-auto w-full max-w-5xl lg:mt-16" title="" />
          <dl className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3 lg:mt-16">
            <div>
              <dt className="text-d-3 font-bold text-pista">mira</dt>
              <dd className="mt-2 max-w-sm text-lg">From the Latin <i>mirari</i>, to look at with wonder. The words mirror and miracle grew from the same root.</dd>
            </div>
            <div>
              <dt className="text-d-3 font-bold text-rose">synt</dt>
              <dd className="mt-2 max-w-sm text-lg">From the Greek <i>syntithenai</i>, to put together. It is the start of the word synthesis.</dd>
            </div>
            <div>
              <dt className="text-d-3 font-bold text-marigold">Eight letters, eight pieces</dt>
              <dd className="mt-2 max-w-sm text-lg">So the m is made of eight simple shapes. Every picture on this site is those same eight, put together another way.</dd>
            </div>
          </dl>
          <ul className="mt-14 grid max-w-3xl grid-cols-8 gap-2 sm:gap-5" aria-hidden="true">
            {PIECE_IDS.map((id, i) => (
              <li key={id} className="text-center">
                <Block id={id} className="mx-auto h-auto w-full max-w-24" />
                <span className="mt-1 block text-xl font-bold text-lilac">{letters[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="risen on-light bg-sky pb-28 pt-20 text-plum lg:pb-52 lg:pt-32" aria-labelledby="where-title">
        <Rise color="#5CC8F2" />
        <div className="shell">
          <h2 id="where-title" className="max-w-[16ch] text-d-1">Based in India, working worldwide</h2>
          <p className="mt-7 max-w-xl text-lead">We work remotely, with hours of overlap for teams in Europe, the Middle East, Asia-Pacific and the Americas.</p>
          <div className="mt-9 flex flex-wrap items-center gap-7">
            <Button href="/contact" look="plum">Start a project</Button>
            <Button href="/careers" look="white">Join the team</Button>
          </div>
        </div>
      </section>

      <Principles />
      <Closing />
    </>
  );
}
