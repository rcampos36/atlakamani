import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PageTransition } from "@/components/motion/page-transition";
import { ReservationProvider } from "@/components/reservation/reservation-provider";
import { getDictionary } from "@/content/dictionary";
import { lowestRate, roomOptions } from "@/content/rooms";
import { fontVariables } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileReserveBar } from "./mobile-reserve-bar";

/** The html document shared by the Spanish and English root layouts. */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);
  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <noscript>
          <style>{`[data-reveal],[data-scroll-effect]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-ivory px-5 py-3 font-medium text-ink focus:translate-y-0"
        >
          {t.nav.skip}
        </a>
        <MotionProvider>
          <ReservationProvider
            strings={t.reservation}
            rooms={roomOptions(locale, t.common.perNight)}
            locale={locale}
          >
            <Header
              locale={locale}
              nav={t.nav}
              reserve={t.common.reserve}
              place={t.common.place}
            />
            <PageTransition>
              <main id="main" tabIndex={-1} className="outline-none">
                {children}
              </main>
            </PageTransition>
            <Footer locale={locale} />
            <MobileReserveBar
              label={t.common.reserve}
              price={`${t.common.from} $${lowestRate} ${t.common.perNight}`}
            />
          </ReservationProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
