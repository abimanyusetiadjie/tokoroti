import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";

import { DemoModeBanner } from "@/components/shared/DemoModeBanner";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const metadata: Metadata = {
  title: {
    default: "Jenju Bakery — Bika Ambon Medan & Aneka Bolu Tangerang",
    template: "%s | Jenju Bakery",
  },
  description:
    "Toko kue rumahan di Taman Poris Gaga, Cipondoh, Tangerang sejak 2015. Bika Ambon Medan, Bolu Marmer, Brownies, dan Hampers — 100% Halal & tanpa pengawet.",
  robots: isDemoMode
    ? {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
        },
      }
    : {
        index: true,
        follow: true,
      },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${outfit.variable}`}
    >
      <body className="min-h-dvh overflow-x-clip bg-white font-sans text-forest antialiased selection:bg-bakery-orange/20 selection:text-forest">
        <DemoModeBanner />
        {children}
      </body>
    </html>
  );
}
