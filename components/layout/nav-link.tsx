"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const on = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={on ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}
