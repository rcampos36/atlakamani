import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { navPages, routes, type Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import logo from "../../../public/images/branding/atlakamani-logo.png";

const linkClass =
  "inline-flex min-h-11 items-center underline-offset-6 decoration-1 hover:underline active:opacity-60 xl:min-h-9";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <footer className="bg-ocean text-ivory">
      <div className="shell pt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))] md:pt-36">
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 font-display text-[2.5rem] sm:gap-4 sm:text-5xl tracking-[-0.02em]">
              <Image src={logo} alt="" width={64} height={61} className="h-13 w-auto sm:h-15" />
              {site.name}
            </p>
            <p className="mt-6 max-w-[32ch] text-sand">{t.footer.description}</p>
          </div>
          <nav aria-label={t.nav.footerLabel} className="lg:col-span-3 lg:col-start-7">
            <ul className="grid grid-cols-2 gap-x-6">
              {navPages.map((page) => (
                <li key={page}>
                  <Link href={routes[page][locale]} className={linkClass}>
                    {t.nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3 lg:col-start-10">
            <address className="text-sand not-italic lg:mt-1">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region}, {site.address.country}
            </address>
            <p className="mt-5 flex flex-col items-start">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} whitespace-nowrap`}
              >
                WhatsApp {site.phone.display}
                <span className="sr-only"> ({t.common.newTab})</span>
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Instagram
                <span className="sr-only"> ({t.common.newTab})</span>
              </a>
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-x-8 text-[0.9375rem] text-sand md:mt-28 md:flex-row md:items-center">
          <p className="md:mr-auto">
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap gap-x-8">
            <Link href={routes.privacy[locale]} className={linkClass}>
              {t.nav.privacy}
            </Link>
            <Link href={routes.terms[locale]} className={linkClass}>
              {t.nav.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
