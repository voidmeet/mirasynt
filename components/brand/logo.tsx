import { cn } from "@/lib/utils";
import {
  MONOGRAM,
  MONOGRAM_PATH,
  WORDMARK_DOT,
  WORDMARK_PATH,
  WORDMARK_RING,
  WORDMARK_VIEWBOX,
} from "@/components/brand/logo-data";

/**
 * The Pulse wordmark: Michroma "mirasynt", outlined, with the i's dot as a pulsing star.
 * Letters use currentColor; the star is always Mira red.
 */
export function Wordmark({ className, animated = true, title = "Mirasynt" }: { className?: string; animated?: boolean; title?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={cn("h-6 w-auto", className)} role="img" aria-label={title}>
      <path d={WORDMARK_PATH} fill="currentColor" />
      <circle cx={WORDMARK_RING.cx} cy={WORDMARK_RING.cy} r={WORDMARK_RING.r} fill="none" stroke="#FF4D2E" strokeWidth={WORDMARK_RING.width} />
      {animated && (
        <circle cx={WORDMARK_RING.cx} cy={WORDMARK_RING.cy} r={WORDMARK_RING.r} fill="none" stroke="#FF4D2E" strokeWidth={WORDMARK_RING.width * 0.7} className="pulse-ring" />
      )}
      <circle cx={WORDMARK_DOT.cx} cy={WORDMARK_DOT.cy} r={WORDMARK_DOT.r} fill="#FF4D2E" className={animated ? "pulse-dot" : undefined} />
    </svg>
  );
}

/** Square monogram: a squared "m" whose last stem carries the star, reading "mi". */
export function Monogram({ className, ring = true, title }: { className?: string; ring?: boolean; title?: string }) {
  const t = `translate(${MONOGRAM.dx} ${MONOGRAM.dy})`;
  return (
    <svg viewBox="0 0 256 256" className={cn("h-8 w-8", className)} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g transform={t}>
        <path d={MONOGRAM_PATH} fill="none" stroke="currentColor" strokeWidth={MONOGRAM.stem} strokeLinecap="butt" strokeLinejoin="round" />
        <circle cx={MONOGRAM.dot.cx} cy={MONOGRAM.dot.cy} r={MONOGRAM.dot.r} fill="#FF4D2E" />
        {ring && <circle cx={MONOGRAM.dot.cx} cy={MONOGRAM.dot.cy} r={MONOGRAM.ring.r} fill="none" stroke="#FF4D2E" strokeWidth={MONOGRAM.ring.width} />}
      </g>
    </svg>
  );
}

/** Stand-alone pulse (dot + expanding ring) for status chips and accents. */
export function PulseDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex h-2.5 w-2.5", className)} aria-hidden="true">
      <span className="absolute inset-0 animate-ring rounded-full border-2 border-mira" />
      <span className="relative h-full w-full rounded-full bg-mira" />
    </span>
  );
}
