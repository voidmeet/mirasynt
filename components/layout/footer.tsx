import Link from "next/link";
import { Mark } from "@/components/brand/logo";
import { practices, servicesByPractice } from "@/data/services";
import { nav, site } from "@/data/site";

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="shell pt-20 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Mark className="h-10 w-10 text-paper/10" />
            <p className="mt-6 max-w-xs text-paper/60">{site.description}</p>
            <p className="label mt-6 text-paper/40">{site.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <FooterCol title="Company">
              {nav.map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.label}
                </FooterLink>
              ))}
              <FooterLink href="/contact">Contact</FooterLink>
            </FooterCol>
            <FooterCol title="Build">
              {servicesByPractice("product")
                .slice(0, 4)
                .map((s) => (
                  <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                    {s.title}
                  </FooterLink>
                ))}
            </FooterCol>
            <FooterCol title="Scale">
              {[...servicesByPractice("platform"), ...servicesByPractice("intelligence")].map((s) => (
                <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Contact">
              <li>
                <a href={`mailto:${site.email}`} className="link-underline break-all text-paper/80 hover:text-paper">
                  {site.email}
                </a>
              </li>
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="link-underline text-paper/80 hover:text-paper">
                    {p.display}
                  </a>
                </li>
              ))}
              {socials.map((s) => (
                <FooterLink key={s.label} href={s.href}>
                  {s.label}
                </FooterLink>
              ))}
            </FooterCol>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div aria-hidden="true" className="mt-20 select-none lg:mt-28">
          <p className="translate-y-[12%] whitespace-nowrap text-center text-[22vw] font-semibold leading-[0.8] tracking-[-0.07em] text-paper/[0.07] xl:text-[19rem]">
            mirasynt
          </p>
        </div>
      </div>

      <div className="relative z-10 border-t border-line-dark bg-ink">
        <div className="shell flex flex-col gap-3 py-6 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.year} {site.legalName}. {site.tagline}
          </p>
          <p className="label text-paper/40">
            {practices.length} practices · {practices.reduce((n, p) => n + servicesByPractice(p.id).length, 0)} services · one team
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="label mb-5 text-paper/40">{title}</p>
      <ul className="space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className="link-underline text-paper/80 hover:text-paper">
          {children}
        </a>
      ) : (
        <Link href={href} className="link-underline text-paper/80 hover:text-paper">
          {children}
        </Link>
      )}
    </li>
  );
}
