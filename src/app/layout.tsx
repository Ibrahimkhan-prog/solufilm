import type { Metadata } from "next";
import {
  Space_Grotesk,
  Inter,
  IBM_Plex_Mono,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500","600","700"], variable: "--font-space-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-plex-mono", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500","600","700"], variable: "--font-cormorant", display: "swap" });

export const metadata: Metadata = {
  title: "Solufilm Inc | Window Film Installation - Montreal, Laval, Laurentides",
  description:
    "Heat-reducing, UV-blocking window film installed for homes and businesses across Rive Nord, Rive Sud, Montreal, Laval and the Laurentides. Request a quote today.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`h-full ${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} ${cormorant.variable}`}>
      <body className="min-h-full flex flex-col bg-anthracite text-off-white">
        {children}
      </body>
    </html>
  );
}
