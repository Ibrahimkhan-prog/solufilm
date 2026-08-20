import { Phone, MessageSquare, FileText } from "lucide-react";
import Link from "next/link";
import { PHONE_TEL } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

export default function MobileCtaBar({
  phoneTel,
  locale,
  dict,
}: {
  phoneTel?: string;
  locale: Locale;
  dict: Dictionary;
}) {
  const tel = phoneTel || PHONE_TEL;

  return (
    <nav
      aria-label="Quick contact"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-anthracite-line bg-anthracite/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3">
        <a
          href={`tel:${tel}`}
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-off-white/80 active:scale-[0.96] transition-transform"
        >
          <Phone size={18} strokeWidth={1.5} aria-hidden />
          <span className="text-[11px] font-medium">{dict.call}</span>
        </a>
        <a
          href={`sms:${tel}`}
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 border-x border-anthracite-line text-off-white/80 active:scale-[0.96] transition-transform"
        >
          <MessageSquare size={18} strokeWidth={1.5} aria-hidden />
          <span className="text-[11px] font-medium">{dict.text}</span>
        </a>
        <Link
          href={`/${locale}/quote`}
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 bg-navy text-off-white active:scale-[0.96] transition-transform"
        >
          <FileText size={18} strokeWidth={1.5} aria-hidden />
          <span className="text-[11px] font-medium">{dict.quote}</span>
        </Link>
      </div>
    </nav>
  );
}
