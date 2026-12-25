import Link from "next/link";
import { Cutout } from "@/components/blocks/render";
import { Rise } from "@/components/ui/scroll";
import { Wordmark } from "@/components/brand/logo";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="risen bg-plum-deep pt-20 text-white lg:pt-28">
      <Rise color="#1F0423" />
      <div className="shell grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark className="h-12 w-auto lg:h-14" />
          <p className="mt-6 text-d-3 font-bold">{site.tagline}</p>
          <p className="mt-3 max-w-sm text-lilac">{site.description}</p>
          <ul className="mt-8 space-y-1 text-lg">
            <li><a href={`mailto:${site.email}`} className="text-link inline-block py-1">{site.email}</a></li>
            {site.phones.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`} className="inline-block py-1 hover:underline">{p.display}</a></li>
            ))}
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} rel="noreferrer" className="inline-block py-1 hover:underline">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 md:col-span-7">
          <ul>
            {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block py-1.5 font-bold hover:underline">{n.label}</Link></li>
            ))}
          </ul>
          {[services.slice(0, 6), services.slice(6)].map((list, i) => (
            <ul key={i} className="col-start-2 sm:col-start-auto">
              {list.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="inline-block py-1.5 text-lilac hover:text-white hover:underline">{s.title}</Link></li>
              ))}
            </ul>
          ))}
        </nav>
      </div>
      <p className="shell mt-16 text-lilac">© {site.year} {site.legalName}. {site.location}.</p>
      {/* The m, too big for the page. */}
      <div className="shell mt-10 h-[22vw] max-h-[19rem] overflow-hidden" aria-hidden="true">
        <Cutout name="m" width={1400} height={1052} className="h-auto w-full" />
      </div>
    </footer>
  );
}
