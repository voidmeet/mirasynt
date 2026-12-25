"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { enhance } from "@/lib/client/enhance";
import { loader } from "@/lib/client/dom";

/** How long the loading screen takes to cover the page before the next one is put in place. Matches globals.css. */
const COVER = 300;

/** Switches on the page's behaviour after every navigation, and shows the loading screen between pages. */
export function Enhancer() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const undo = enhance();
    loader()?.arrived();
    return undo;
  }, [pathname]);

  useEffect(() => {
    let here = window.location.pathname;
    const off = new AbortController();
    const { signal } = off;

    // Before the links' own handlers: cover the page first, then go.
    window.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== window.location.origin) return;
      if (a.pathname === window.location.pathname) return;
      const l = loader();
      if (!l) return;
      e.preventDefault();
      if (l.busy()) return;
      l.start();
      const to = a.pathname + a.search + a.hash;
      window.setTimeout(() => {
        here = a.pathname;
        router.push(to);
      }, COVER);
    }, { signal, capture: true });

    // Back and forward change the page at once, so the screen has to be there at once.
    window.addEventListener("popstate", () => {
      if (window.location.pathname === here) return;
      here = window.location.pathname;
      loader()?.start(true);
    }, { signal, capture: true });
    return () => off.abort();
  }, [router]);

  return null;
}
