"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/**
 * Crossfades between pages. Keyed by address and limited to enter and exit, so
 * updates within a page (hydration included) never trigger a transition.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} default="none" enter="page" exit="page">
      {children}
    </ViewTransition>
  );
}
