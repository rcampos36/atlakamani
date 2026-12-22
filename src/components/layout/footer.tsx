import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { navPages, routes, type Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import logo from "../../../public/images/branding/atlakamani-logo.png";

const linkClass =
  "inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-clay hover:underline lg:min-h-9";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="bg-sand text-ink">
      <div className="shell pt-16 pb-8 md:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src={logo} alt="" width={72} height={69} className="h-17 w-auto" />
            <p className="mt-6 max-w-[34ch]">{t.footer.description}</p>
          </div>
          <nav aria-label={t.nav.footerLabel} className="lg:col-span-3 lg:col-start-6">
            <h2 className="font-display text-2xl">{t.footer.explore}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6">
              {navPages.map((page) => (
                <li key={page}>
                  <Link href={routes[page][locale]} className={linkClass}>
                    {t.nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl">{t.footer.contact}</h2>
            <ul className="mt-3">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                  aria-label={`WhatsApp ${site.phone.display} (${t.common.newTab})`}
                >
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                  aria-label={`Instagram (${t.common.newTab})`}
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl">{t.footer.find}</h2>
            <address className="mt-4 leading-relaxed not-italic">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region}
              <br />
              {site.address.country}
            </address>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-14 -mb-[0.08em] font-display text-[clamp(4rem,19.6vw,23rem)] leading-[0.86] tracking-[-0.045em] text-ocean select-none md:mt-20"
        >
          {site.name}
        </p>

        <div className="mt-10 flex flex-col gap-x-8 gap-y-2 border-t border-driftwood/40 pt-6 text-[0.9375rem] text-bark md:flex-row md:items-center">
          <p className="md:mr-auto">
            © {year} {site.name}. {t.footer.rights}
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
