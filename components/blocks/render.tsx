import { cn } from "@/lib/utils";
import type { PieceId } from "@/lib/blocks/pieces";

/** Table colours, by practice. Used by the site and by scripts/render. */
export const TABLES = { product: "#2B1458", platform: "#0E5A45", intelligence: "#4A1250", strategy: "#8C1F4B", plum: "#430F49" } as const;

/** A studio picture of the blocks from public/render (made by scripts/render). It drifts a little inside its frame. */
export function Render({ name, alt = "", className, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 92vw" }: { name: string; alt?: string; className?: string; sizes?: string }) {
  return (
    <span className={cn("render", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/render/${name}.webp`} srcSet={`/render/${name}-s.webp 560w, /render/${name}.webp 1120w`} sizes={sizes} alt={alt} width={1120} height={840} loading="lazy" decoding="async" />
    </span>
  );
}

/** A cut-out with its own soft shadow. */
export function Cutout({ name, width, height, className }: { name: string; width: number; height: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/render/${name}.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" className={className} />;
}

/** One block, for a marker or an icon. */
export const Block = ({ id, className }: { id: PieceId; className?: string }) => <Cutout name={`piece-${id}`} width={300} height={300} className={className} />;
