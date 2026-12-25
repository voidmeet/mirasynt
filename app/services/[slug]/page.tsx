import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop } from "@/components/sections/page-top";
import { Closing, Process, ServiceTiles } from "@/components/sections/shared";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { getService, services } from "@/data/services";
import { site } from "@/data/site";

/** Each practice has its own light. */
const tint = { product: "plum", platform: "forest", intelligence: "indigo", strategy: "wine" } as const;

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
      <PageTop
        title={service.title}
        intro={service.intro}
        shot={service.slug}
        tint={tint[service.practice]}
        back={<Link href="/services" className="text-link mb-5 inline-block py-1.5">All services</Link>}
      >
        <Button href={`/contact?service=${service.slug}`}>Discuss your project</Button>
      </PageTop>

      <section className="on-light bg-white py-20 lg:py-32">
        <div className="shell grid gap-x-16 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-d-2">What you get</h2>
            <ul className="mt-9 lg:mt-12">
              {service.deliverables.map((d) => (
                <li key={d} className="border-t border-plum/35 py-4 text-xl leading-snug last:border-b">{d}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-12 lg:col-span-5">
            <div>
              <h2 className="text-d-3">Where it helps most</h2>
              <ul className="mt-6 space-y-4">
                {service.fits.map((f) => <li key={f} className="border-l-4 border-wine pl-4 text-lg">{f}</li>)}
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

      <section className="on-light bg-white py-20 lg:py-32" aria-labelledby="related-title">
        <div className="shell">
          <h2 id="related-title" className="mb-10 text-d-2 lg:mb-14">Related services</h2>
          <ServiceTiles list={related} />
        </div>
      </section>

      <Closing title={`Talk to us about ${/^(UI|API|AI)/.test(service.title) ? service.title : service.title === "DevOps" ? "DevOps" : service.title.toLowerCase()}`} action={{ label: "Discuss your project", href: `/contact?service=${service.slug}` }} />
    </>
  );
}
