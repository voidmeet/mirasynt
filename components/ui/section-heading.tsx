import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}

/** Two-column editorial heading: label on the left, title + intro on the right. */
export function SectionHeading({ label, title, intro, className, dark, id }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12", className)}>
      <p className={cn("label lg:col-span-3 lg:pt-3", dark && "text-paper/55")} data-reveal>
        {label}
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className="text-display-md font-semibold" data-reveal>
          {title}
        </h2>
        {intro && (
          <p
            className={cn("mt-6 max-w-2xl text-lg leading-relaxed", dark ? "text-paper/65" : "text-ink-muted")}
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
