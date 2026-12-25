import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { nav, site } from "@/data/site";
import { NavLink } from "./nav-link";

export function Header() {
  return (
    <header data-header className="site-header fixed inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-pista focus:px-4 focus:py-2 focus:font-bold focus:text-plum">
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between lg:h-20">
        <Link href="/" aria-label={`${site.name}, home`} className="block">
          <Wordmark className="h-8 w-auto lg:h-10" title="" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <NavLink key={n.href} href={n.href} className="py-2 text-[1.0625rem] decoration-pista decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline">
              {n.label}
            </NavLink>
          ))}
          <Button href="/contact" className="ml-2 !min-h-11 !px-5 !py-2">Discuss your project</Button>
        </nav>
        <button type="button" data-menu-button aria-expanded="false" aria-controls="menu" className="-mr-2 min-h-11 px-2 text-lg font-bold md:hidden">
          <span data-menu-label>Menu</span>
        </button>
      </div>
      <div id="menu" data-menu hidden className="h-[calc(100svh-4rem)] overflow-y-auto bg-[#14031a] md:hidden">
        <nav aria-label="Menu" className="shell flex min-h-full flex-col pb-8 pt-4">
          {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
            <NavLink key={n.href} href={n.href} className="py-3 text-4xl font-bold tracking-tight aria-[current=page]:text-pista">
              {n.label}
            </NavLink>
          ))}
          <div className="mt-auto space-y-1 pt-10 text-lg text-lilac">
            <a href={`mailto:${site.email}`} className="block py-1.5 text-white">{site.email}</a>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="block py-1.5">{p.display}</a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
