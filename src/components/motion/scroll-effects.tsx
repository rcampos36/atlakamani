"use client";

import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { useRef, type ReactNode } from "react";

/*
 * The server cannot know about reduced motion, so its HTML holds the starting position. The
 * data-scroll-effect rules in globals.css and SiteDocument clear it when nothing will move it.
 */

/** Moves its content a little slower than the page. The child must fill it. */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <m.div data-scroll-effect className="absolute inset-x-0 -inset-y-[7%]" style={reduced ? undefined : { y }}>
        {children}
      </m.div>
    </div>
  );
}

/** Opens from a framed picture to the full width of the page while scrolling in. */
export function ExpandOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0.15, 1],
    ["inset(10% 16% 0% 16%)", "inset(0% 0% 0% 0%)"],
  );
  return (
    <div ref={ref} className={className}>
      <m.div data-scroll-effect className="relative h-full" style={reduced ? undefined : { clipPath }}>
        {children}
      </m.div>
    </div>
  );
}
