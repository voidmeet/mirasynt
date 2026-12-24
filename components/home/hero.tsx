"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { initHeroIntro } from "@/lib/motion/scenes";
import { Button } from "@/components/ui/button";
import { PulseDot } from "@/components/brand/logo";

// Three.js loads after the text, so the headline paints first.
const StarCanvas = dynamic(() => import("@/components/home/star-canvas").then((m) => m.StarCanvas), { ssr: false });

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => (root.current ? initHeroIntro(root.current) : undefined), []);


  return (
    <section id="hero" ref={root} data-scene="hero" className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 lg:pb-20" aria-labelledby="hero-title">
      {/* the star */}
      <div className="hero-star pointer-events-none absolute inset-0 lg:left-[38%]" aria-hidden="true" data-star="#hero">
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
