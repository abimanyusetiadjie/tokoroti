import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

// Load both Google Fonts as variable fonts (2 single woff2 files instead of 8 static weights)
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#133A27",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tokoroti-beta.vercel.app"),
  title: {
    default: "Jenju Bakery — Bika Ambon Medan & Aneka Bolu Tangerang",
    template: "%s | Jenju Bakery",
  },
  description:
    "Toko kue rumahan di Taman Poris Gaga, Cipondoh, Tangerang sejak 2015. Bika Ambon Medan, Bolu Marmer, Brownies, dan Hampers — 100% Halal & tanpa pengawet.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Jenju Bakery",
    title: "Jenju Bakery — Kue Rumahan Hangat Sejak 2015",
    description:
      "Bika Ambon Medan, Bolu Marmer, Brownies Almond & Hampers dari dapur Taman Poris Gaga, Tangerang. 100% Halal, tanpa pengawet, fresh baked setiap pagi mulai 06.30 WIB.",
    images: [
      {
        url: "/images/products/bika-besar.webp",
        width: 639,
        height: 639,
        alt: "Bika Ambon Medan hangat dari Jenju Bakery Tangerang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jenju Bakery — Bika Ambon Medan & Aneka Bolu Tangerang",
    description:
      "Kue rumahan hangat tanpa pengawet sejak 2015 di Taman Poris Gaga, Tangerang.",
    images: ["/images/products/bika-besar.webp"],
  },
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
        {children}
      </body>
    </html>
  );
}
