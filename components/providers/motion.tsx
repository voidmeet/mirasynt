"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initSmoothScroll } from "@/lib/motion/scenes";

/**
 * Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
 * Skipped entirely when the visitor prefers reduced motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const { lenis, cleanup } = initSmoothScroll();
    if (!lenis) return;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      cleanup();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // New route: start at the top and recompute trigger positions once fonts/layout settle.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
}

