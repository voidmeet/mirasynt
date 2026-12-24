"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type Variant = "star" | "ghost" | "night" | "ghost-night";

const variants: Record<Variant, string> = {
  // on dark backgrounds
  star: "bg-mira text-white hover:bg-flare hover:text-midnight",
  ghost: "border border-star/25 text-star hover:border-star hover:bg-star hover:text-midnight",
  // on light (ice) backgrounds
  night: "bg-midnight text-white hover:bg-mira",
  "ghost-night": "border border-night/25 text-night hover:border-night hover:bg-night hover:text-white",
};

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  magnetic?: boolean;
}

/** Link button. Magnetic: drifts toward the pointer a little, then springs back. */
export function Button({ href, children, variant = "star", className, arrow = true, magnetic = true }: ButtonProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.25,
      y: (e.clientY - (r.top + r.height / 2)) * 0.35,
      duration: 0.4,
      ease: "power3",
    });
  };
  const onLeave = () => ref.current && gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" });

  const inner = (
    <span
      ref={ref}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors duration-300 sm:h-14 sm:px-7 sm:text-base",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </span>
  );

  const external = /^(https?:|mailto:|tel:)/.test(href);
  const common = { onPointerMove: onMove, onPointerLeave: onLeave, className: "inline-block rounded-full" };
  return external ? (
    <a href={href} {...common}>
      {inner}
    </a>
  ) : (
    <Link href={href} {...common}>
      {inner}
    </Link>
  );
}
