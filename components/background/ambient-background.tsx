"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed, full-viewport backdrop: faint grid, two slow-drifting glow blobs
 * (blue + violet — the "two lines becoming one" motif carried through as
 * light), and a radial highlight that follows the pointer. Pure CSS/JS,
 * no canvas, so it stays cheap and accessible.
 */
export function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      const el = glowRef.current;
      if (!el) return;
      const xPct = (e.clientX / window.innerWidth) * 100;
      const yPct = (e.clientY / window.innerHeight) * 100;
      el.style.setProperty("--mx", `${xPct}%`);
      el.style.setProperty("--my", `${yPct}%`);
    }
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base">
      {/* faint structural grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      {/* drifting blobs */}
      <div className="absolute left-[8%] top-[-10%] h-[42rem] w-[42rem] animate-float-slow rounded-full bg-grad-radial-blue blur-3xl" />
      <div className="absolute right-[4%] top-[18%] h-[38rem] w-[38rem] animate-float-slower rounded-full bg-grad-radial-violet blur-3xl" />
      <div className="absolute bottom-[-15%] left-[30%] h-[34rem] w-[34rem] animate-float-slow rounded-full bg-grad-radial-blue opacity-60 blur-3xl" />

      {/* pointer-following highlight */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-60 transition-opacity"
        style={
          {
            "--mx": "50%",
            "--my": "20%",
            background:
              "radial-gradient(600px circle at var(--mx) var(--my), rgba(255,255,255,0.06), transparent 60%)",
          } as React.CSSProperties
        }
      />

      {/* base vignette to keep edges deep black */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#05060A_85%)]" />
    </div>
  );
}
