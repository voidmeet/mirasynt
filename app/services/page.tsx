import type { Metadata } from "next";
import { TableTop } from "@/components/blocks/table-top";
import { Closing, Engagement, ServiceTiles } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";
import { Rise } from "@/components/ui/scroll";
import { practices, services, servicesByPractice } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Web, mobile, custom software, APIs, cloud, DevOps, AI, automation, UI/UX design, digital transformation and technical consulting, from one team.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <TableTop
        title="Every IT service, until the problem is solved"
        cue={`See all ${services.length}`}
        intro={`${services.length} services, one company. Take one or combine several. We are finished when your problem is gone, not when the invoice is sent.`}
        picture="m"
        surface="surface-indigo"
      >
        <Button href="/contact">Start a project</Button>
      </TableTop>
      <div className="risen on-light bg-white">
        <Rise color="#fff" />
        {practices.map((p) => (
          <section key={p.id} id={p.id} className="shell border-plum py-16 lg:py-24 [&:not(:first-of-type)]:border-t-2" aria-labelledby={`${p.id}-title`}>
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
