import Link from "next/link";
import { Phone, MessageSquare, FileText } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type PhoneProps = { phoneDisplay?: string; phoneTel?: string };
type DictProps = { dict?: Dictionary };

export function CallButton({
  className = "",
  quiet = true,
  phoneTel,
  dict,
}: { className?: string; quiet?: boolean } & PhoneProps & DictProps) {
  const tel = phoneTel || PHONE_TEL;
  const label = dict?.call ?? "Call";
  if (quiet) {
    return (
      <a
        href={`tel:${tel}`}
        className={`inline-flex items-center justify-center gap-1.5 min-h-11 px-2 text-sm text-silver transition-[color,transform] hover:text-off-white hover:scale-[1.02] active:scale-[0.96] ${className}`}
      >
        <Phone size={15} strokeWidth={1.5} aria-hidden />
        <span>{label}</span>
      </a>
    );
  }
  return (
    <a
      href={`tel:${tel}`}
      className={`inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-lg border border-anthracite-line text-off-white/90 transition-[color,border-color,transform] hover:border-navy-bright hover:text-off-white hover:scale-[1.02] active:scale-[0.96] ${className}`}
    >
      <Phone size={16} strokeWidth={1.5} aria-hidden />
      <span>{label}</span>
    </a>
  );
}

export function TextButton({
  className = "",
  quiet = true,
  phoneTel,
  dict,
}: { className?: string; quiet?: boolean } & PhoneProps & DictProps) {
  const tel = phoneTel || PHONE_TEL;
  const label = dict?.text ?? "Text";
  if (quiet) {
    return (
      <a
        href={`sms:${tel}`}
        className={`inline-flex items-center justify-center gap-1.5 min-h-11 px-2 text-sm text-silver transition-[color,transform] hover:text-off-white hover:scale-[1.02] active:scale-[0.96] ${className}`}
      >
        <MessageSquare size={15} strokeWidth={1.5} aria-hidden />
        <span>{label}</span>
      </a>
    );
  }
  return (
    <a
      href={`sms:${tel}`}
      className={`inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-lg border border-anthracite-line text-off-white/90 transition-[color,border-color,transform] hover:border-navy-bright hover:text-off-white hover:scale-[1.02] active:scale-[0.96] ${className}`}
    >
      <MessageSquare size={16} strokeWidth={1.5} aria-hidden />
      <span>{label}</span>
    </a>
  );
}

export function QuoteButton({
  className = "",
  locale,
  dict,
}: { className?: string; locale: Locale } & DictProps) {
  const label = dict?.quote ?? "Request a Quote";
  return (
    <Link
      href={`/${locale}/quote`}
      className={`inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-lg bg-navy text-off-white font-medium transition-[background-color,transform] hover:bg-navy-bright hover:scale-[1.02] active:scale-[0.96] ${className}`}
    >
      <FileText size={16} strokeWidth={1.5} aria-hidden />
      <span>{label}</span>
    </Link>
  );
}

export function DisplayPhone({ phoneDisplay, phoneTel }: PhoneProps) {
  const display = phoneDisplay || PHONE_DISPLAY;
  const tel = phoneTel || PHONE_TEL;
  return (
    <a href={`tel:${tel}`} className="font-mono-data hover:text-off-white transition-colors">
      {display}
    </a>
  );
}
