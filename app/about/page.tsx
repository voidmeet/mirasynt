import type { Metadata } from "next";
import { Wordmark } from "@/components/brand/logo";
import { PageTop } from "@/components/sections/page-top";
import { Closing, Principles } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "Mirasynt is a software company in India where strategy, design, engineering, cloud and AI work as one team. Who we are and what the name means.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageTop
        title="One team, start to finish"
        intro="Mirasynt is a software company for businesses that want one accountable partner to design, build and run their systems, instead of a chain of vendors."
        shot="about"
        tint="forest"
      />

      <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="story-title">
        <div className="shell grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 id="story-title" className="text-d-2 lg:col-span-6">Good ideas get lost between teams</h2>
          <div className="max-w-2xl space-y-5 text-lead lg:col-span-6">
            <p>Designers hand over to developers who have never met the users. Developers hand over to an operations team that has never seen the code. The client inherits something nobody can look after.</p>
            <p>We started Mirasynt to close those gaps. Strategy, design, engineering, cloud and AI sit in one team, share one plan and answer for one result: your product working, for real users.</p>
          </div>
        </div>
      </section>

      <section className="bg-plum py-20 text-white lg:py-32" aria-labelledby="name-title">
        <div className="shell">
          <h2 id="name-title" className="text-d-2">What the name means</h2>
          <Wordmark className="mt-12 h-auto w-full max-w-5xl lg:mt-16" title="" />
          <dl className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3 lg:mt-16">
            <div>
              <dt className="text-d-3 font-bold">Mira</dt>
              <dd className="mt-2 max-w-sm text-lg text-lilac">From the Latin <i>mirari</i>, to look at with wonder. We take it as a standard: work worth a second look.</dd>
            </div>
            <div>
              <dt className="text-d-3 font-bold">Synt</dt>
              <dd className="mt-2 max-w-sm text-lg text-lilac">From the Greek <i>syntithenai</i>, to put together. It is the start of the word synthesis.</dd>
            </div>
            <div>
              <dt className="text-d-3 font-bold">Eight pieces</dt>
              <dd className="mt-2 max-w-sm text-lg text-lilac">The name has eight letters, so the m is built from eight shapes: one for each discipline in our team, each useful alone and stronger together.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="on-light bg-[#EBDDEE] py-20 text-plum lg:py-32" aria-labelledby="where-title">
        <div className="shell">
          <h2 id="where-title" className="max-w-[16ch] text-d-2">Based in India, working worldwide</h2>
          <p className="mt-7 max-w-xl text-lead">We work remotely, with hours of overlap for teams in Europe, the Middle East, Asia-Pacific and the Americas.</p>
          <div className="mt-9 flex flex-wrap items-center gap-7">
            <Button href="/contact" look="plum">Discuss your project</Button>
            <Button href="/careers" look="line">See open roles</Button>
          </div>
        </div>
      </section>

      <Principles />
      <Closing />
    </>
  );
}
