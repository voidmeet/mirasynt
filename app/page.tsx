import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/home/hero";
import { EngagementPicker, PracticesRail, PrinciplesReveal, ProcessTrack, Synthesis } from "@/components/home/scenes";
import { CtaFinale, FaqSection, StackMarquee } from "@/components/sections/shared";
import { faqs } from "@/data/content";
import { featuredRole, roles } from "@/data/roles";
import { site } from "@/data/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url };

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />
      <Hero />
      <StackMarquee />
      <Synthesis />
      <PracticesRail />
      <ProcessTrack />
      <EngagementPicker />
      <PrinciplesReveal />

      {/* An honest note + careers */}
      <section className="day py-24 lg:py-36" aria-labelledby="early-title">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="early-title" className="text-d-2">
              We&apos;re new, and that works in your favour
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-night-muted">
              <p>
                Mirasynt is a young company. We won&apos;t pretend otherwise with borrowed logos or inflated numbers. What you
                get instead is what larger agencies can&apos;t offer: our founders, hands-on, on your project.
              </p>
              <p>
                Want to see how we work before committing? Start with a fixed-scope discovery sprint. It&apos;s built for exactly
                that.
              </p>
            </div>
          </div>
          <Link
            href="/careers"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-midnight p-8 text-star sm:p-10 lg:col-span-5 lg:col-start-8"
          >
            <span className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-star-glow opacity-70 blur-2xl transition-transform duration-700 group-hover:scale-125" aria-hidden="true" />
            <span className="relative text-flare">We&apos;re hiring: {roles.length} open roles</span>
            <span className="relative mt-16 block font-display text-d-3">{featuredRole.title}</span>
            <span className="relative mt-4 block max-w-sm text-star-muted">{featuredRole.summary}</span>
            <span className="relative mt-10 inline-flex items-center gap-2 font-medium">
              See all roles
              <ArrowUpRight className="h-5 w-5 text-mira transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <FaqSection />
      <CtaFinale />
    </>
  );
}
