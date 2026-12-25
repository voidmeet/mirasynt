import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Piece } from "@/components/blocks/picture";
import { TableTop } from "@/components/blocks/table-top";
import { Closing, Process, ServiceTiles } from "@/components/sections/shared";
import { Rise } from "@/components/ui/scroll";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { getService, services } from "@/data/services";
import { site } from "@/data/site";

/** Tops alternate between the three table colours, by practice. */
const surface = { product: "surface-indigo", platform: "surface-forest", intelligence: "surface-plum", strategy: "surface-forest" } as const;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.short} ${s.intro}`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} by ${site.name}`, description: s.short },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const same = services.filter((s) => s.slug !== service.slug && s.practice === service.practice);
  const related = [...same, ...services.filter((s) => s.practice !== service.practice)].slice(0, 3);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.intro,
    serviceType: service.title,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: "Worldwide",
    url: `${site.url}/services/${service.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${site.url}/services/${service.slug}` },
    ],
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={breadcrumbLd} />
      <TableTop
        title={service.title}
        intro={service.intro}
        picture={service.picture}
        cue="See what you get"
        surface={surface[service.practice]}
        back={<Link href="/services" className="text-link mb-5 inline-block py-1.5">All services</Link>}
      >
        <Button href={`/contact?service=${service.slug}`}>Start a project</Button>
      </TableTop>

      <section className="risen on-light bg-pista pb-24 pt-16 text-plum lg:pb-48 lg:pt-24" aria-label="When it is solved">
        <Rise color="#C9E265" />
        <p className="shell"><span className="block max-w-[24ch] text-d-2 font-bold">Solved when {service.solved}</span></p>
      </section>

      <section className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32">
        <Rise color="#fff" />
        <div className="shell grid gap-x-16 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-d-2">What you get</h2>
            <ul className="mt-9 lg:mt-12">
              {service.deliverables.map((d) => (
                <li key={d} className="border-t-2 border-plum py-5 text-xl font-bold leading-snug last:border-b-2 lg:text-2xl">{d}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-12 lg:col-span-5">
            <div>
              <h2 className="text-d-3">Where it helps most</h2>
              <ul className="mt-6 space-y-4">
                {service.fits.map((f, i) => (
                  <li key={f} className="flex gap-4 text-lg">
                    <Piece id={service.pieces[i % service.pieces.length]} tone="light" className="mt-0.5 h-6 w-6 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-d-3">What we usually work with</h2>
              <p className="mt-5 text-lg">{service.stack.slice(0, -1).join(", ")} and {service.stack[service.stack.length - 1]}.</p>
              <p className="mt-2 text-ink-soft">If your team already uses something else, we use that.</p>
            </div>
          </div>
        </div>
      </section>

      <Process />

      <section className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="related-title">
        <Rise color="#fff" />
        <div className="shell">
          <h2 id="related-title" className="mb-10 text-d-2 lg:mb-14">Often built together</h2>
          <ServiceTiles list={related} />
        </div>
      </section>

      <Closing action={{ label: "Build your brief", href: `/contact?service=${service.slug}` }} />
    </>
  );
}
