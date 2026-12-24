"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/logo";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open ? "border-b border-star/10 bg-midnight/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-mira focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between lg:h-20">
        <Link href="/" aria-label={`${site.name} home`} className="text-star">
          <Wordmark className="h-[22px] lg:h-[26px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-[15px] transition-colors",
                isActive(item.href) ? "text-star" : "text-star-muted hover:text-star",
              )}
            >
              {item.label}
              {isActive(item.href) && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-mira" aria-hidden="true" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group hidden h-10 items-center gap-1.5 rounded-full bg-mira px-5 text-[14px] font-medium text-white transition-colors hover:bg-flare hover:text-midnight sm:inline-flex"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-star/20 md:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="h-[calc(100svh-4rem)] overflow-y-auto border-t border-star/10 bg-midnight md:hidden">
        <nav aria-label="Mobile" className="shell flex flex-col py-6">
          {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="flex items-center justify-between border-b border-star/10 py-5 font-display text-2xl"
            >
              {item.label}
              <ArrowUpRight className="h-6 w-6 text-mira" aria-hidden="true" />
            </Link>
          ))}
          <div className="mt-10 space-y-2 text-star-muted">
            <a href={`mailto:${site.email}`} className="block text-lg text-star">
              {site.email}
            </a>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="block">
                {p.display}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
