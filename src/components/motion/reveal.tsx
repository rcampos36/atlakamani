"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number };

/** Gentle fade and rise for text blocks. */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease: [0.22, 0.7, 0.2, 1], delay }}
    >
      {children}
    </m.div>
  );
}

/** Slow reveal for photographs: the frame opens while the image settles. */
export function ImageReveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      data-reveal
      className={`overflow-hidden ${className ?? ""}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.3, ease: [0.22, 0.7, 0.2, 1], delay }}
    >
      <m.div
        data-reveal
        className="h-full w-full"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.22, 0.7, 0.2, 1], delay }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
