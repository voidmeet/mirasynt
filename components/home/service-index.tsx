import Link from "next/link";
import { Shot } from "@/components/ui/shot";
import { practices, services, servicesByPractice } from "@/data/services";

/** All twelve services by practice. On wide screens the picture follows the service you point at. */
export function ServiceIndex() {
  return (
    <section id="services" data-index className="on-light bg-white py-20 lg:py-32" aria-labelledby="services-title">
      <div className="shell">
        <div className="grid gap-x-14 gap-y-5 lg:grid-cols-12">
          <h2 id="services-title" className="text-d-2 lg:col-span-5">What we do</h2>
          <p className="max-w-md text-lead text-ink-soft lg:col-span-7 lg:self-end">Twelve services in four practices. Take one, or let us handle the whole product.</p>
        </div>
        <div className="mt-12 grid gap-x-14 lg:mt-20 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden bg-plum-deep">
              {services.map((s, i) => (
                <div key={s.slug} data-view={s.slug} className={`index-view ${i === 0 ? "is-on" : ""}`}>
                  <Shot name={s.slug} className="h-full w-full" sizes="50vw" />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            {practices.map((p) => (
              <div key={p.id} className="border-t-2 border-plum pb-12 pt-7 last:pb-0 lg:pb-16 lg:pt-8">
                <Shot name={servicesByPractice(p.id)[0].slug} className="mb-7 aspect-[16/10] w-full lg:hidden" sizes="100vw" />
                <h3 className="text-d-3">{p.title}</h3>
                <p className="mt-2 max-w-xl text-ink-soft">{p.summary}</p>
                <ul className="mt-5">
                  {servicesByPractice(p.id).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} data-shows={s.slug} className="group grid gap-x-6 border-t border-plum/20 py-4 sm:grid-cols-[14rem_1fr] sm:items-baseline">
                        <span className="text-xl font-bold tracking-tight group-hover:underline">{s.title}</span>
                        <span className="text-ink-soft">{s.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
