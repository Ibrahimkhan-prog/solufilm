import type { Metadata } from "next";
import {
  Space_Grotesk,
  Inter,
  IBM_Plex_Mono,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MobileCtaBar from "@/components/mobile-cta-bar";
import SmoothScroll from "@/components/smooth-scroll";
import { getSiteWideSettings } from "@/lib/sanity";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solufilm Inc | Window Film Installation - Montreal, Laval, Laurentides",
  description:
    "Heat-reducing, UV-blocking window film installed for homes and businesses across Rive Nord, Rive Sud, Montreal, Laval and the Laurentides. Request a quote today.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const siteWide = await getSiteWideSettings();

  return (
    <html
      lang="en"
      className={`h-full ${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} ${cormorant.variable}`}
    >
      <body className="min-h-full flex flex-col bg-anthracite text-off-white">
        <SmoothScroll />
        <SiteHeader siteWide={siteWide} />
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <SiteFooter />
        <MobileCtaBar phoneTel={siteWide?.phoneTel} />
      </body>
    </html>
  );
}