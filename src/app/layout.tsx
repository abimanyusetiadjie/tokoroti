import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";

import { DemoModeBanner } from "@/components/shared/DemoModeBanner";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const metadata: Metadata = {
  title: {
    default: "Jenju Bakery — Artisan Heritage Bakery Sejak 2015",
    template: "%s | Jenju Bakery",
  },
  description:
    "Bika Ambon Medan bersarang lembut dan aneka bolu rumahan Halal & tanpa pengawet sejak 2015 di Taman Poris Gaga, Cipondoh, Tangerang. Pesan langsung dari dapur kami lebih hemat.",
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
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-dvh overflow-x-clip bg-[var(--bg-cream)] font-sans text-[var(--text-primary)] antialiased selection:bg-[#B8935E]/25 selection:text-[var(--text-primary)]">
        <DemoModeBanner />
        {children}
      </body>
    </html>
  );
}
