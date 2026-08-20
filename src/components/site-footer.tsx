import Link from "next/link";
import { MapPin, Mail, ShieldCheck, CalendarCheck } from "lucide-react";
import { SERVICE_AREAS, QUOTE_EMAIL } from "@/lib/site";
import { DisplayPhone } from "./contact-buttons";
import LogoMark from "./logo-mark";
import { getSiteSettings, getSiteWideSettings } from "@/lib/sanity";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

export default async function SiteFooter({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const settings = await getSiteSettings();
  const siteWide = await getSiteWideSettings();

  const badge1 = dict.footer.badge1;
  const badge2 = dict.footer.badge2;

  const areas = siteWide?.serviceAreas?.length ? siteWide.serviceAreas : SERVICE_AREAS;
  const email = siteWide?.quoteEmail || QUOTE_EMAIL;
  const description = dict.footer.description;

  const SITE_LINKS = [
    { href: `/${locale}`, label: dict.footer.home },
    { href: `/${locale}/services`, label: dict.footer.services },
    { href: `/${locale}/gallery`, label: dict.footer.gallery },
    { href: `/${locale}/quote`, label: dict.footer.getQuote },
    { href: `/${locale}/faq`, label: dict.footer.faq },
    { href: `/${locale}/blog`, label: dict.footer.blog },
    { href: `/${locale}/contact`, label: dict.footer.contactLink },
  ];

  return (
    <footer className="border-t border-anthracite-line bg-anthracite-raised pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 lg:py-14 grid gap-6 sm:gap-10 grid-cols-2 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <span className="inline-flex items-center gap-2">
            <LogoMark size={22} />
            <span className="font-display text-lg font-semibold text-off-white">
              Solufilm
            </span>
          </span>
          <p className="mt-3 text-sm leading-relaxed text-silver max-w-xs">
            {description}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-off-white mb-2 lg:mb-3">
            {dict.footer.serviceAreas}
          </h3>
          <ul className="space-y-1.5 lg:space-y-2 text-sm text-silver">
            {areas.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <MapPin size={14} strokeWidth={1.5} className="text-navy-bright shrink-0" aria-hidden />
                {area}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-medium text-off-white mb-2 lg:mb-3">{dict.footer.contact}</h3>
          <ul className="space-y-1.5 lg:space-y-2 text-sm text-silver">
            <li>
              <DisplayPhone phoneDisplay={siteWide?.phoneDisplay} phoneTel={siteWide?.phoneTel} />
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} strokeWidth={1.5} className="text-navy-bright shrink-0" aria-hidden />
              <a href={`mailto:${email}`} className="hover:text-off-white transition-colors break-all">
                {email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-medium text-off-white mb-2 lg:mb-3">{dict.footer.site}</h3>
          <ul className="space-y-1.5 lg:space-y-2 text-sm text-silver">
            {SITE_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-off-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-anthracite-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 lg:py-6 flex flex-wrap items-center gap-x-6 gap-y-1.5 lg:gap-x-8 lg:gap-y-3">
          <span className="inline-flex items-center gap-2 text-xs lg:text-sm text-silver">
            <ShieldCheck size={14} strokeWidth={1.5} className="text-navy-bright shrink-0 lg:hidden" aria-hidden />
            <ShieldCheck size={16} strokeWidth={1.5} className="text-navy-bright shrink-0 hidden lg:block" aria-hidden />
            {badge1}
          </span>
          <span className="inline-flex items-center gap-2 text-xs lg:text-sm text-silver">
            <CalendarCheck size={14} strokeWidth={1.5} className="text-navy-bright shrink-0 lg:hidden" aria-hidden />
            <CalendarCheck size={16} strokeWidth={1.5} className="text-navy-bright shrink-0 hidden lg:block" aria-hidden />
            {badge2}
          </span>
        </div>
      </div>

      <div className="border-t border-anthracite-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 lg:py-5 text-xs text-silver/70">
          &copy; {new Date().getFullYear()} Solufilm Inc. {dict.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
