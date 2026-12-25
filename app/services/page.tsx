import type { Metadata } from "next";
import { TableTop } from "@/components/blocks/table-top";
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
      <TableTop
        title="Twelve things we make from eight pieces"
        intro={`${services.length} services, one team. Pick one or combine several: the people, the rhythm and the standards stay the same.`}
        picture="m"
        surface="surface-indigo"
      >
        <Button href="/contact">Start a project</Button>
      </TableTop>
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
