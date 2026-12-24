import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";
import { servicesByPractice } from "@/data/services";
import { nav, site } from "@/data/site";

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  const build = servicesByPractice("product").slice(0, 4);
  const scale = [...servicesByPractice("platform"), ...servicesByPractice("intelligence")];
  return (
    <footer className="grain relative overflow-hidden bg-midnight-deep text-star">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-star-glow opacity-30 blur-3xl" />
      <div className="shell relative pt-20 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-d-4">{site.tagline}</p>
            <p className="mt-5 max-w-xs text-star-muted">{site.description}</p>
            <p className="mt-6 text-sm text-star-faint">{site.location}</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <Col title="Company">
              {nav.map((n) => (
                <FLink key={n.href} href={n.href}>
                  {n.label}
                </FLink>
              ))}
              <FLink href="/contact">Contact</FLink>
            </Col>
            <Col title="Build">
              {build.map((s) => (
                <FLink key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </FLink>
              ))}
            </Col>
            <Col title="Scale">
              {scale.map((s) => (
                <FLink key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </FLink>
              ))}
            </Col>
            <Col title="Talk to us">
              <li>
                <a href={`mailto:${site.email}`} className="link-line break-all text-star/85 hover:text-star">
                  {site.email}
                </a>
              </li>
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="link-line text-star/85 hover:text-star">
                    {p.display}
                  </a>
                </li>
              ))}
              {socials.map((s) => (
                <FLink key={s.label} href={s.href}>
                  {s.label}
                </FLink>
              ))}
            </Col>
          </div>
        </div>

        <div className="mt-20 lg:mt-28" aria-hidden="true">
          <Wordmark className="h-auto w-full text-star/[0.08]" animated={false} title="" />
        </div>
      </div>
      <div className="relative border-t border-star/10">
        <div className="shell flex flex-col gap-2 py-6 text-sm text-star-faint sm:flex-row sm:justify-between">
          <p>
            © {site.year} {site.legalName}. All rights reserved.
          </p>
          <p>Designed and built by Mirasynt.</p>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-5 text-sm font-medium text-star-faint">{title}</p>
      <ul className="space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}

function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  const ext = href.startsWith("http");
  return (
    <li>
      {ext ? (
        <a href={href} target="_blank" rel="noreferrer" className="link-line text-star/85 hover:text-star">
          {children}
        </a>
      ) : (
        <Link href={href} className="link-line text-star/85 hover:text-star">
          {children}
        </Link>
      )}
    </li>
  );
}
