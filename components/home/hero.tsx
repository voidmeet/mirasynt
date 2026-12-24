"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { PulseDot } from "@/components/brand/logo";

gsap.registerPlugin(SplitText, useGSAP);

// Three.js loads after the text, so the headline paints first.
const StarCanvas = dynamic(() => import("@/components/home/star-canvas").then((m) => m.StarCanvas), { ssr: false });

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const h1 = root.current!.querySelector<HTMLElement>("[data-split]")!;
      if (reduce) {
        h1.classList.add("is-split");
        return;
      }
      const split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "line" });
      h1.classList.add("is-split");
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-star", { scale: 0.4, autoAlpha: 0, duration: 2.2 }, 0)
        .from(split.lines, { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.35)
        .from(".hero-fade", { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.9);
      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section id="hero" ref={root} className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 lg:pb-20" aria-labelledby="hero-title">
      {/* the star */}
      <div className="hero-star pointer-events-none absolute inset-0 lg:left-[38%]" aria-hidden="true">
        <StarCanvas className="absolute inset-0" scrollTrigger="#hero" />
      </div>
      {/* legibility veil on small screens */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent lg:bg-gradient-to-r lg:from-midnight lg:via-midnight/40 lg:to-transparent" aria-hidden="true" />

      <div className="shell relative">
        <p className="hero-fade mb-8 inline-flex items-center gap-3 rounded-full border border-star/15 bg-midnight/40 px-4 py-2 text-sm text-star-muted backdrop-blur">
          <PulseDot />
          Now taking on new projects
        </p>
        <h1 id="hero-title" data-split className="max-w-[16ch] text-d-1 text-star">
          Built to work as one.
        </h1>
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <p className="hero-fade max-w-xl text-lead text-star-muted lg:col-span-6">
            Mirasynt is a software studio. We design, build and run web, mobile, cloud and AI products with every discipline in
            one team, so nothing gets lost between them.
          </p>
          <div className="hero-fade flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Button href="/contact">Start a project</Button>
            <Button href="/services" variant="ghost">
              What we build
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
