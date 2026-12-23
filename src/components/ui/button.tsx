import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex tide min-h-14 items-center justify-center px-9 text-center text-base leading-tight font-medium";

const variants = {
  clay: "bg-clay text-ivory [--tide:var(--color-ocean)]",
  ivory: "bg-ivory text-ink hover:text-ivory active:text-ivory [--tide:var(--color-clay)]",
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
