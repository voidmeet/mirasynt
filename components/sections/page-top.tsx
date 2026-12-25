import { Shot } from "@/components/ui/shot";
import { cn } from "@/lib/utils";

export type Tint = "plum" | "indigo" | "forest" | "wine";

/** Page top: what this page is about, over a studio render. The tint matches the light in the render. */
export function PageTop({ title, intro, shot, tint = "plum", back, children }: { title: string; intro: string; shot: string; tint?: Tint; back?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className={cn("page-top relative overflow-hidden text-white", `tint-${tint}`)}>
      <Shot name={shot} eager className="page-shot" sizes="(min-width: 1024px) 65vw, 100vw" />
      <div className="shell relative flex flex-col justify-end pb-14 pt-[72vw] sm:pt-[60vw] lg:min-h-[min(46rem,92svh)] lg:pb-20 lg:pt-40">
        <div className="lg:w-[52%]">
          {back}
          <h1 className={title.length > 26 ? "text-d-2" : "text-d-1"}>{title}</h1>
          <p className="mt-6 max-w-[33rem] text-lead text-lilac">{intro}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
