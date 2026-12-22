import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-13 items-center justify-center gap-3 rounded-[2px] px-7 text-base leading-tight font-medium text-center transition-colors duration-300 active:scale-[0.985]";

const variants = {
  clay: "bg-clay text-ivory hover:bg-ink",
  ivory: "bg-ivory text-ink hover:bg-sand",
  outline: "border border-current hover:bg-ink hover:border-ink hover:text-ivory",
  outlineLight: "border border-ivory/60 text-ivory hover:bg-ivory hover:border-ivory hover:text-ink",
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "clay", className = "") =>
  `${base} ${variants[variant]} ${className}`;

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Text for assistive tech when the link opens a new tab. */
  newTab?: string;
};

export function ButtonLink({ href, children, variant, className, newTab }: Props) {
  const classes = buttonClass(variant, className);
  if (!newTab)
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
      <span className="sr-only"> ({newTab})</span>
    </a>
  );
}
