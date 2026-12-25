"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { enhance } from "@/lib/client/enhance";

/** Switches on the page's behaviour after every navigation, and off again before the next. */
export function Enhancer() {
  const pathname = usePathname();
  useEffect(() => enhance(), [pathname]);
  return null;
}
