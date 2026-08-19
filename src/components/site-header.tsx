"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CallButton, QuoteButton } from "./contact-buttons";
import LogoMark from "./logo-mark";
import type { SiteWideSettings } from "@/lib/sanity";

export default function SiteHeader({ siteWide }: { siteWide: SiteWideSettings | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => !href.includes("#") && pathname === href;

  const NAV_LINKS = [
    { href: "/services", label: siteWide?.navServicesLabel || "Services" },
    { href: "/gallery", label: siteWide?.navGalleryLabel || "Gallery" },
    { href: "/blog", label: siteWide?.navBlogLabel || "Blog" },
    { href: "/about", label: siteWide?.navAboutLabel || "About" },
  ];

  const navLinkClass = (href: string) => {
    const active = isActive(href);
    return `relative rounded-full px-4 py-2 text-base whitespace-nowrap transition-colors ${
      active
        ? "bg-navy/20 text-off-white"
        : "text-silver hover:text-off-white"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-anthracite-line bg-anthracite/90 backdrop-blur">
      <div className="flex w-full items-center justify-between px-6 lg:px-10 h-16">
        {/* Logo, left */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setOpen(false)}
        >
          <LogoMark size={26} />
          <span className="font-display text-lg font-semibold tracking-tight text-off-white whitespace-nowrap">
            Solufilm
          </span>
        </Link>

        {/* Nav links + CTAs, right */}
        <div className="hidden lg:flex items-center gap-6 min-w-0">
          <nav className="flex items-center gap-1 font-body text-silver">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={navLinkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 pl-2">
            <CallButton phoneTel={siteWide?.phoneTel} />
            <QuoteButton className="whitespace-nowrap" />
          </div>
        </div>

        {/* Mobile/tablet hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg text-off-white active:scale-[0.96] transition-transform"
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      {open && (
        <div className="border-t border-anthracite-line bg-anthracite px-4 sm:px-6 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-3 border-b border-anthracite-line/60 transition-colors flex items-center justify-between ${
                    active ? "text-off-white" : "text-silver hover:text-off-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-navy-bright" aria-hidden />
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-4">
            <CallButton className="w-full sm:flex-1" phoneTel={siteWide?.phoneTel} />
            <QuoteButton className="w-full sm:flex-1" />
          </div>
        </div>
      )}
    </header>
  );
}