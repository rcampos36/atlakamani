import { getDictionary } from "@/content/dictionary";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

export function ContactDetails({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const link = "inline-flex min-h-11 items-center break-all underline decoration-1 underline-offset-4 hover:text-clay";
  return (
    <div className="@container">
      <dl className="grid gap-x-10 gap-y-8 @md:grid-cols-2">
        <div>
          <dt className="text-[0.9375rem] text-bark">{t.location.addressLabel}</dt>
          <dd className="mt-2">
            <address className="not-italic">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region}, {site.address.country}
            </address>
          </dd>
        </div>
        <div>
          <dt className="text-[0.9375rem] text-bark">{t.location.transferLabel}</dt>
          <dd className="mt-2">
            {t.location.transferText} {services.transfer.price?.[locale]}.
          </dd>
        </div>
        <div>
          <dt className="text-[0.9375rem] text-bark">{t.location.contactLabel}</dt>
          <dd>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={link}>
              {site.phone.display}
              <span className="sr-only"> ({t.common.newTab})</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[0.9375rem] text-bark">{t.location.instagramLabel}</dt>
          <dd>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
              {site.instagram.handle}
              <span className="sr-only"> ({t.common.newTab})</span>
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
