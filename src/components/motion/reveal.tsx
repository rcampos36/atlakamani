"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number };

const TIDE = [0.22, 0.7, 0.2, 1] as const;

/** Text surfaces in place. It never slides, so reading is not interrupted. */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.4, ease: "easeOut", delay }}
    >
      {children}
    </m.div>
  );
}

/** Photographs are uncovered from the bottom up while the picture settles. */
export function ImageReveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      className={className}
      initial="covered"
      whileInView="open"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      <m.div
        data-reveal
        className="relative h-full w-full overflow-hidden"
        variants={{
          covered: { clipPath: "inset(100% 0% 0% 0%)" },
          open: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 1.7, ease: TIDE, delay }}
      >
        <m.div
          data-reveal
          className="h-full w-full"
          variants={{ covered: { scale: 1.14 }, open: { scale: 1 } }}
          transition={{ duration: 2.4, ease: TIDE, delay }}
        >
          {children}
        </m.div>
      </m.div>
    </m.div>
  );
}
