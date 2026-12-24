import { cn } from "@/lib/utils";

/**
 * The Mirasynt mark: two strands that converge into one line —
 * "built to work as one" drawn as a symbol.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
    >
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path
        d="M7 9.5c6 0 7.5 6.5 12 6.5h6M7 22.5c6 0 7.5-6.5 12-6.5"
        stroke="#F4F2ED"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="25" cy="16" r="2.2" fill="#FF5A1F" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark />
      <span className="text-[19px] font-semibold tracking-[-0.04em]">mirasynt</span>
    </span>
  );
}
