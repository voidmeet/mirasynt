import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { ProcessTrack } from "@/components/home/scenes";
import { CtaFinale, PageHero } from "@/components/sections/shared";
import { getService, practices, services } from "@/data/services";
import { site } from "@/data/site";
import { mailto } from "@/lib/utils";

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
    openGraph: { title: `${s.title} · ${site.name}`, description: s.short },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const practice = practices.find((p) => p.id === service.practice)!;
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
      <PageHero
        kicker={
          <Link href="/services" className="inline-flex items-center gap-2 hover:text-star">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {practice.title}
          </Link>
        }
        title={service.title}
        intro={service.intro}
      >
        <Button href={`/contact?service=${service.slug}`}>Start a project</Button>
      </PageHero>

      <section className="day py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-d-3">What you get</h2>
            <ul className="mt-10 border-t border-night">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-4 border-b border-night/15 py-5 text-lg">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-mira" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-5 lg:col-span-4 lg:col-start-9">
            <div className="rounded-[24px] bg-white/70 p-8">
              <h3 className="font-sans text-lg font-medium">A good fit when</h3>
              <ul className="mt-5 space-y-4">
                {service.fits.map((f) => (
                  <li key={f} className="flex gap-3 text-night-muted">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-mira" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-[24px] bg-midnight p-8 text-star">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-star-glow opacity-60 blur-2xl" aria-hidden="true" />
              <h3 className="relative font-sans text-lg font-medium">Where we usually start</h3>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {service.stack.map((t) => (
                  <li key={t} className="rounded-full border border-star/20 px-3.5 py-1.5 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="relative mt-5 text-sm text-star-muted">We choose tools for your context, not out of habit.</p>
            </div>
            <a href={mailto(site.email, `${service.title} enquiry`)} className="group flex items-center justify-between rounded-[24px] border border-night/15 p-6 transition-colors hover:border-midnight">
              <span>
                <span className="block text-sm text-night-muted">Prefer email?</span>
                <span className="mt-1 block font-medium">{site.email}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-mira transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <ProcessTrack />

      <section className="day py-20 lg:py-28" aria-labelledby="related-title">
        <div className="shell">
          <h2 id="related-title" className="text-d-3">
            Often paired with
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col justify-between gap-10 rounded-[24px] bg-white/70 p-7 transition-colors hover:bg-midnight hover:text-white"
                >
                  <s.icon className="h-7 w-7 text-mira" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xl font-medium">{s.title}</p>
                    <p className="mt-2 text-night-muted group-hover:text-star-muted">{s.short}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaFinale title={`Let's scope your ${service.title} project`} />
    </>
  );
}
