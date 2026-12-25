import Link from "next/link";
import { cn } from "@/lib/utils";

const looks = { pista: "btn-pista", plum: "btn-plum", line: "btn-line" } as const;

export function Button({ href, children, look = "pista", className }: { href: string; children: React.ReactNode; look?: keyof typeof looks; className?: string }) {
  const c = cn("btn", looks[look], className);
  return /^(https?:|mailto:|tel:|#)/.test(href) ? (
    <a href={href} className={c}>{children}</a>
  ) : (
    <Link href={href} className={c}>{children}</Link>
  );
}
