import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EngagementPicker } from "@/components/home/scenes";
import { CtaFinale, PageHero, StackMarquee } from "@/components/sections/shared";
import { practices, services, servicesByPractice } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web, mobile, custom software, APIs, cloud, DevOps, AI, automation, UI/UX design, digital transformation and technical consulting, delivered by one team.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Everything a product needs, from one team"
        intro={`${services.length} services in four practices. Pick one or combine several: every engagement gets the same senior team, rhythm and standards.`}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Discuss your project</Button>
          <Button href="/approach" variant="ghost">
            How we work
          </Button>
        </div>
      </PageHero>

      <section className="day py-20 lg:py-28">
        <div className="shell space-y-6">
          {practices.map((p) => (
            <div key={p.id} className="grid gap-8 rounded-[28px] bg-white/70 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-d-3">{p.title}</h2>
                <p className="mt-4 text-night-muted">{p.summary}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                {servicesByPractice(p.id).map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-night/10 bg-ice/60 p-6 transition-colors hover:border-midnight hover:bg-midnight hover:text-white"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <s.icon className="h-7 w-7 text-mira" strokeWidth={1.5} aria-hidden="true" />
                        <ArrowUpRight className="h-5 w-5 text-night/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xl font-medium">{s.title}</p>
                        <p className="mt-1.5 text-night-muted transition-colors group-hover:text-star-muted">{s.short}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <StackMarquee />
      <EngagementPicker />
      <CtaFinale />
    </>
  );
}
