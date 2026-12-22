import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; className?: string; newTab?: string };

export function TextLink({ href, children, className = "", newTab }: Props) {
  if (newTab)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`text-link ${className}`}>
        {children}
        <span className="sr-only"> ({newTab})</span>
        <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden />
      </a>
    );
  return (
    <Link href={href} className={`text-link ${className}`}>
      {children}
      <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
    </Link>
  );
}
