import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { CtaBand, EngagementSection, Lines, PageHero, PracticesIndex, StackMarquee } from "@/components/sections/blocks";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web, mobile, custom software, APIs, cloud, DevOps, AI, automation, UI/UX design, digital transformation and technical consulting — delivered by one team.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label={`Services · ${services.length} disciplines`}
        title={
          <Lines
            lines={[
              "Everything a product needs,",
              <span key="a">
                from <span className="serif-accent text-accent">one team.</span>
              </span>,
            ]}
          />
        }
        intro="Pick a single service or combine several. Every engagement gets the same senior team, the same delivery rhythm and the same standards."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Discuss your project</Button>
          <Button href="/approach" variant="secondary">
            How we work
          </Button>
        </div>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="shell">
          <PracticesIndex headingLevel="h2" />
        </div>
      </section>

      <StackMarquee />
      <EngagementSection />
      <CtaBand />
    </>
  );
}
