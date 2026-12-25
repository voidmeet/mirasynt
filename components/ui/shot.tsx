import { cn } from "@/lib/utils";

/** One of the studio renders in public/glass, in two sizes. Decorative: the words next to it carry the meaning. */
export function Shot({ name, className, eager, sizes = "(min-width: 1024px) 60vw, 100vw" }: { name: string; className?: string; eager?: boolean; sizes?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/glass/${name}.webp`}
      srcSet={`/glass/${name}-s.webp 700w, /glass/${name}.webp 1400w`}
      sizes={sizes}
      width={1400}
      height={1050}
      alt=""
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={cn("object-cover", className)}
    />
  );
}
