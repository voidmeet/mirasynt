"use client";

import { useEffect, useRef, useState } from "react";
import { mountStar, supportsWebGL } from "@/lib/motion/star";

/** React host for the WebGL star (see lib/motion/star.ts). Falls back to a CSS glow without WebGL. */
export function StarCanvas({ className, scrollTrigger }: { className?: string; scrollTrigger?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    if (!supportsWebGL()) {
      setFallback(true);
      return;
    }
    return mountStar(host.current, { scrollTrigger });
  }, [scrollTrigger]);

  return (
    <div ref={host} className={className}>
      {fallback && <div className="absolute inset-[18%] animate-pulse rounded-full bg-star-glow" aria-hidden="true" />}
    </div>
  );
}
