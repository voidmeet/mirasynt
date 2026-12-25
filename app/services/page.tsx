import type { Metadata } from "next";
import { PageTop } from "@/components/sections/page-top";
import { Closing, Engagement, ServiceTiles } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";
import { practices, services, servicesByPractice } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Web, mobile, custom software, APIs, cloud, DevOps, AI, automation, UI/UX design, digital transformation and technical consulting, from one team.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageTop
        title="Services"
        intro={`${services.length} services in four practices, delivered by one team. Take one, or combine several under a single plan and contract.`}
        shot="services"
        tint="indigo"
      >
        <Button href="/contact">Discuss your project</Button>
      </PageTop>
      <div className="on-light bg-white">
        {practices.map((p) => (
          <section key={p.id} id={p.id} className="shell border-plum py-16 lg:py-24 [&:not(:first-child)]:border-t-2" aria-labelledby={`${p.id}-title`}>
            <div className="mb-10 grid gap-4 lg:mb-14 lg:grid-cols-12">
              <h2 id={`${p.id}-title`} className="text-d-2 lg:col-span-7">{p.title}</h2>
              <p className="max-w-md self-end text-lg text-ink-soft lg:col-span-5">{p.summary}</p>
            </div>
            <ServiceTiles list={servicesByPractice(p.id)} />
          </section>
        ))}
      </div>
      <Engagement />
      <Closing />
    </>
  );
}
