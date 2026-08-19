import Link from "next/link";
import { MapPin, Mail, ShieldCheck, CalendarCheck } from "lucide-react";
import { SERVICE_AREAS, QUOTE_EMAIL } from "@/lib/site";
import { DisplayPhone } from "./contact-buttons";
import LogoMark from "./logo-mark";
import { getSiteSettings, getSiteWideSettings } from "@/lib/sanity";

export default async function SiteFooter() {
  const settings = await getSiteSettings();
  const siteWide = await getSiteWideSettings();

  const badge1 = settings?.footerBadge1Text || "5-Year Installation Warranty";
  const badge2 = settings?.footerBadge2Text || "Serving the region since 2024";

  const areas = siteWide?.serviceAreas?.length ? siteWide.serviceAreas : SERVICE_AREAS;
  const email = siteWide?.quoteEmail || QUOTE_EMAIL;
  const description =
    siteWide?.footerDescription ||
    "Heat-reducing, UV-blocking window film for homes and businesses. Cooler rooms, protected furniture, more privacy, without losing your view.";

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
            Service areas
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
          <h3 className="text-sm font-medium text-off-white mb-2 lg:mb-3">Contact</h3>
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
          <h3 className="text-sm font-medium text-off-white mb-2 lg:mb-3">Site</h3>
          <ul className="space-y-1.5 lg:space-y-2 text-sm text-silver">
            <li><Link href="/" className="hover:text-off-white transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-off-white transition-colors">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-off-white transition-colors">Gallery</Link></li>
            <li><Link href="/quote" className="hover:text-off-white transition-colors">Get a Quote</Link></li>
            <li><Link href="/faq" className="hover:text-off-white transition-colors">FAQ</Link></li>
            <li><Link href="/blog" className="hover:text-off-white transition-colors">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-off-white transition-colors">Contact</Link></li>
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
          &copy; {new Date().getFullYear()} Solufilm Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
