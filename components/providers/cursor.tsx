"use client";

import { useEffect, useRef } from "react";
import { initCursor } from "@/lib/motion/scenes";

/** Cursor in the shape of the logo's pulse (see initCursor). Fine pointers only; off under reduced motion. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => (dot.current && ring.current ? initCursor(dot.current, ring.current) : undefined), []);
  return (
    <>
      <div
        ref={ring}
        data-cursor-ring
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-mira opacity-0 mix-blend-screen"
      />
      <div ref={dot} data-cursor-dot aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[101] -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-mira opacity-0" />
    </>
  );
}
