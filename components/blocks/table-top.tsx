import { cn } from "@/lib/utils";
import type { PictureId, PieceId } from "@/lib/blocks/pieces";
import { Cue } from "@/components/ui/scroll";
import { Outline, Picture } from "./picture";

/** Page top: words on the left, the eight blocks as this page's picture on the right. */
export function TableTop({
  title,
  intro,
  picture,
  gap,
  surface = "surface-plum",
  back,
  cue = "Scroll for more",
  children,
}: {
  title: string;
  intro: string;
  picture: PictureId;
  gap?: PieceId;
  surface?: string;
  back?: React.ReactNode;
  /** What comes next on the page. */
  cue?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-table={picture} data-gap={gap} data-top className={cn("surface relative overflow-hidden text-white", surface)}>
      <div className="shell grid gap-x-10 gap-y-6 pb-28 pt-24 lg:min-h-[min(60rem,100svh)] lg:grid-cols-12 lg:pb-[max(11rem,min(11vw,9.5rem)+2.5rem)] lg:pt-28">
        <div className="above-table order-2 self-end lg:order-1 lg:col-span-6">
          {back}
          <h1 className={cn("text-d-1", title.length > 24 && "!text-d-2")}>{title}</h1>
          <p className="mt-7 max-w-[34rem] text-lead text-lilac">{intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            {children}
            <Cue to="#next">{cue}</Cue>
          </div>
        </div>
        <div data-slot className="relative order-1 flex h-[42svh] min-h-60 items-center justify-center lg:order-2 lg:col-span-6 lg:h-auto lg:min-h-[26rem]">
          <Picture name={picture} missing={gap} className="flat max-h-[24rem] w-full" title={`${labels[picture]} made of eight coloured blocks`} />
          {gap && <Outline only={gap} />}
        </div>
      </div>
      <span id="next" className="absolute bottom-0 scroll-mt-16" />
    </section>
  );
}

export const labels: Record<PictureId, string> = {
  m: "The letter m",
  globe: "A globe",
  phone: "A phone",
  key: "A key",
  bridge: "A bridge",
  elephant: "An elephant",
  cloud: "A cloud",
  rocket: "A rocket",
  robot: "A robot",
  clock: "An alarm clock",
  eye: "An eye",
  butterfly: "A butterfly",
  lighthouse: "A lighthouse",
  chart: "A rising chart",
  sorted: "Shapes sorted in rows",
  mixed: "Loose shapes",
};
