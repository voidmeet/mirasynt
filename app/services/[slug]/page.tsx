import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBand, PageHero, ProcessSection } from "@/components/sections/blocks";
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
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.short} ${service.intro}`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} — ${site.name}`, description: service.short },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const practice = practices.find((p) => p.id === service.practice)!;
  const related = services.filter((s) => s.slug !== service.slug && s.practice === service.practice).slice(0, 3);
  const fill = services.filter((s) => s.practice !== service.practice && !related.includes(s));
  const relatedFull = [...related, ...fill].slice(0, 3);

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
        label={`${practice.index} — ${practice.title}`}
        title={
          <span>
            <span style={{ "--i": 0 } as React.CSSProperties}>{service.title}</span>
          </span>
        }
        intro={service.intro}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href={`/contact?service=${service.slug}`}>Start a project</Button>
          <Link href="/services" className="inline-flex h-12 items-center gap-2 px-3 text-[15px] text-ink-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All services
          </Link>
        </div>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label" data-reveal>
              What you get
            </p>
            <ul className="mt-8 border-t border-ink">
              {service.deliverables.map((d, i) => (
                <li
                  key={d}
                  className="flex items-start gap-5 border-b border-line py-5 text-lg tracking-[-0.01em]"
                  data-reveal
                  style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
                >
                  <span className="mt-1 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6 lg:col-span-4 lg:col-start-9">
            <div className="rounded-3xl border border-line bg-paper-raised p-8" data-reveal>
              <p className="label">A good fit when</p>
              <ul className="mt-6 space-y-4">
                {service.fits.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-ink p-8 text-paper" data-reveal>
              <p className="label text-paper/50">Typical tools</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.stack.map((t) => (
                  <li key={t} className="rounded-full border border-line-dark px-3.5 py-1.5 text-sm text-paper/85">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-paper/50">
                We pick tools for your context — these are where we usually start.
              </p>
            </div>
            <a
              href={mailto(site.email, `${service.title} enquiry`)}
              className="group flex items-center justify-between rounded-3xl border border-line p-6 transition-colors hover:border-ink"
              data-reveal
            >
              <span>
                <span className="label block">Prefer email?</span>
                <span className="mt-1 block font-medium">{site.email}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <div className="border-t border-line">
        <ProcessSection compact />
      </div>

      <section className="border-t border-line py-20 lg:py-28" aria-labelledby="related-title">
        <div className="shell">
          <h2 id="related-title" className="text-display-sm font-semibold" data-reveal>
            Often paired with
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {relatedFull.map((s) => (
              <li key={s.slug} data-reveal>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col justify-between gap-10 rounded-3xl border border-line p-7 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <s.icon className="h-6 w-6 text-accent group-hover:text-accent-bright" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xl font-semibold tracking-[-0.02em]">{s.title}</p>
                    <p className="mt-2 text-ink-muted group-hover:text-paper/65">{s.short}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Let&apos;s scope your
            <br />
            <span className="serif-accent">{service.title}</span> project.
          </>
        }
      />
    </>
  );
}
