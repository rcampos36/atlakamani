"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { navPages, routes, type Locale, type PageKey } from "@/lib/i18n";
import logo from "../../../public/images/branding/atlakamani-logo.png";
import { LanguageSelector } from "./language-selector";

type Props = { locale: Locale; nav: Dictionary["nav"]; reserve: string; place: string };

/** Pages that open with a photograph or a dark ground under the header. */
const darkOpenings: PageKey[] = ["home", "about", "restaurant", "location"];

/** top: over the opening. away: scrolling down, out of the photographs' way. shown: scrolling up. */
type Position = "top" | "away" | "shown";

function usePosition() {
  const [position, setPosition] = useState<Position>("top");
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y < 48) setPosition("top");
      else if (y > last + 4) setPosition(y > 320 ? "away" : "shown");
      else if (y < last - 4) setPosition("shown");
      last = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return position;
}

export function Header({ locale, nav, reserve, place }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const position = usePosition();
  const path = pathname.replace(/\/$/, "") || "/";
  const light = position === "top" && darkOpenings.some((page) => routes[page][locale] === path);
  const closeMenu = () => menu.current?.close();

  const links = (pages: readonly (typeof navPages)[number][]) => (
    <ul className="flex items-center gap-x-1 xl:gap-x-4">
      {pages.map((page) => (
        <li key={page}>
          <Link
            href={routes[page][locale]}
            aria-current={path === routes[page][locale] ? "page" : undefined}
            className="flex h-11 items-center px-2 text-[0.9375rem] decoration-1 underline-offset-8 hover:underline aria-[current=page]:underline"
          >
            {nav[page]}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,translate] duration-700 ease-tide focus-within:translate-y-0 ${
        light ? "text-ivory" : "text-ink"
      } ${position === "top" ? "" : "bg-ivory"} ${position === "away" ? "-translate-y-full" : ""}`}
    >
      <div
        className={`shell relative flex items-center transition-[height] duration-700 ease-tide ${
          position === "top" ? "h-20 lg:h-28" : "h-18"
        }`}
      >
        <Link
          href={routes.home[locale]}
          className="absolute left-1/2 flex min-h-11 -translate-x-1/2 items-center gap-2.5"
          aria-label={`${site.name}, ${nav.home}`}
        >
          <Image src={logo} alt="" width={48} height={46} className="h-10 w-auto lg:h-11" />
          <span className="font-display text-[1.625rem] leading-none tracking-[-0.015em] xl:text-[1.875rem]">
            {site.name}
          </span>
        </Link>

        <button
          type="button"
          aria-label={nav.open}
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="-ml-2 flex h-12 items-center px-2 lg:hidden"
        >
          {nav.menu}
        </button>

        <nav
          aria-label={nav.label}
          className="-ml-2 hidden grow items-center justify-between lg:flex"
        >
          {links(navPages.slice(0, 4))}
          {links(navPages.slice(4))}
        </nav>

        <div className="ml-auto flex items-center lg:ml-2 xl:ml-4">
          <div className="hidden lg:block">
            <LanguageSelector locale={locale} label={nav.language} />
          </div>
          <ReserveButton
            variant={light ? "ivory" : "clay"}
            className="ml-3 !hidden !min-h-11 !px-6 sm:!inline-flex"
          >
            {reserve}
          </ReserveButton>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label={nav.label}
        className="sheet fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-palm text-ivory"
      >
        <div className="shell flex min-h-full flex-col">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <button
              type="button"
              aria-label={nav.close}
              onClick={closeMenu}
              className="-ml-2 flex h-12 items-center px-2"
            >
              {nav.closeShort}
            </button>
            <LanguageSelector locale={locale} label={nav.language} />
          </div>
          <nav aria-label={nav.label} className="flex grow items-end py-8">
            <ul className="w-full">
              {(["home", ...navPages] as const).map((page, i) => (
                <li key={page} className="enter" style={{ "--delay": `${80 + i * 60}ms` } as never}>
                  <Link
                    href={routes[page][locale]}
                    onClick={closeMenu}
                    aria-current={path === routes[page][locale] ? "page" : undefined}
                    className="block py-1 font-display text-[clamp(2.5rem,min(13vw,7.4dvh),5rem)] leading-[1.04] tracking-[-0.03em] aria-[current=page]:text-sand aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-8"
                  >
                    {nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="shrink-0 pb-10 text-sand">
            {place}
            <br />
            <a
              href={`https://wa.me/${site.phone.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-ivory underline decoration-1 underline-offset-4"
            >
              WhatsApp {site.phone.display}
            </a>
          </p>
        </div>
      </dialog>
    </header>
  );
}
