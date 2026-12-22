"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore } from "react";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { navPages, routes, type Locale } from "@/lib/i18n";
import logo from "../../../public/images/branding/atlakamani-logo.png";
import { LanguageSelector } from "./language-selector";

type Props = { locale: Locale; nav: Dictionary["nav"]; reserve: string; place: string };

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function Header({ locale, nav, reserve, place }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 48,
    () => false,
  );
  const isHome = pathname.replace(/\/$/, "") === routes.home[locale].replace(/\/$/, "");
  const overPhoto = isHome && !scrolled;
  const closeMenu = () => menu.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ${
        overPhoto ? "text-ivory" : "text-ink"
      } ${scrolled ? "bg-ivory shadow-[0_1px_0_rgb(116_101_88/0.25)]" : ""}`}
    >
      <div
        className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ${
          scrolled ? "h-18" : "h-20 lg:h-26"
        }`}
      >
        <Link
          href={routes.home[locale]}
          className="flex min-h-11 items-center gap-3"
          aria-label={`${site.name}, ${nav.home}`}
        >
          <Image src={logo} alt="" width={48} height={46} className="h-11 w-auto lg:h-12" />
          <span className="font-display text-[1.75rem] leading-none tracking-[-0.01em]">
            {site.name}
          </span>
        </Link>

        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex items-center xl:gap-4">
            {navPages.map((page) => {
              const current = pathname === routes[page][locale];
              return (
                <li key={page}>
                  <Link
                    href={routes[page][locale]}
                    aria-current={current ? "page" : undefined}
                    className="group flex h-11 items-center px-2 text-[0.9375rem] font-medium"
                  >
                    <span
                      className={`border-b pb-0.5 transition-colors duration-300 group-hover:border-current ${
                        current ? "border-terracotta" : "border-transparent"
                      }`}
                    >
                      {nav[page]}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:gap-4">
          <div className="hidden lg:block">
            <LanguageSelector locale={locale} label={nav.language} />
          </div>
          <ReserveButton
            variant={overPhoto ? "ivory" : "clay"}
            className="!hidden !min-h-11 !px-6 sm:!inline-flex"
          >
            {reserve}
          </ReserveButton>
          <button
            type="button"
            aria-label={nav.open}
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="-mr-3 grid size-12 place-items-center lg:hidden"
          >
            <Menu size={26} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label={nav.label}
        className="sheet fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ocean text-ivory"
      >
        <div className="relative flex min-h-full flex-col overflow-hidden">
          <span
            aria-hidden
            className="wave-mark pointer-events-none absolute -right-24 bottom-10 size-88 opacity-[0.07]"
          />
          <div className="shell flex h-20 shrink-0 items-center justify-between">
            <LanguageSelector locale={locale} label={nav.language} />
            <button
              type="button"
              aria-label={nav.close}
              onClick={closeMenu}
              className="-mr-3 grid size-12 place-items-center"
            >
              <X size={28} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <nav aria-label={nav.label} className="shell flex grow items-center py-6">
            <ul className="w-full">
              {(["home", ...navPages] as const).map((page, i) => (
                <li key={page} className="enter" style={{ "--delay": `${80 + i * 45}ms` } as never}>
                  <Link
                    href={routes[page][locale]}
                    onClick={closeMenu}
                    aria-current={pathname === routes[page][locale] ? "page" : undefined}
                    className="block py-1.5 font-display text-[clamp(2.25rem,min(11vw,6.6dvh),4.5rem)] leading-[1.08] tracking-[-0.02em] aria-[current=page]:text-sand aria-[current=page]:underline aria-[current=page]:decoration-terracotta aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-8"
                  >
                    {nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shell shrink-0 space-y-1 pt-2 pb-10 text-sand">
            <p>{place}</p>
            <a
              href={`https://wa.me/${site.phone.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-ivory underline underline-offset-4"
            >
              WhatsApp {site.phone.display}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
