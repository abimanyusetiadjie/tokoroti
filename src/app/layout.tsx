import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";

import { DemoModeBanner } from "@/components/shared/DemoModeBanner";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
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
    default: "Jenju Bakery — Fresh Baked Setiap Hari Sejak 2015",
    template: "%s | Jenju Bakery",
  },
  description:
    "Bika Ambon Medan dan aneka bolu rumahan Halal & tanpa pengawet sejak 2015 di Taman Poris Gaga, Cipondoh, Tangerang. Pesan langsung via WhatsApp lebih hemat.",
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
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-dvh overflow-x-clip bg-[var(--bg-cream)] font-sans text-[var(--text-primary)] antialiased">
        <DemoModeBanner />
        {children}
      </body>
    </html>
  );
}
