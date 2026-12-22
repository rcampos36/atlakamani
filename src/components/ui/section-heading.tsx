import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

type Props = {
  title: string;
  id?: string;
  text?: string;
  children?: ReactNode;
  /** Draws the terracotta inlay above the heading. */
  inlay?: boolean;
  tone?: "dark" | "light";
};

export function SectionHeading({ title, id, text, children, inlay = true, tone = "dark" }: Props) {
  return (
    <div className={inlay ? "inlay pt-8 md:pt-12" : ""}>
      <Reveal className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h2 id={id} className="display-lg lg:col-span-7">
          {title}
        </h2>
        {(text || children) && (
          <div className="lg:col-span-4 lg:col-start-9">
            {text && (
              <p className={`lead max-w-[34ch] ${tone === "dark" ? "text-bark" : "text-sand"}`}>
                {text}
              </p>
            )}
            {children}
          </div>
        )}
      </Reveal>
    </div>
  );
}
