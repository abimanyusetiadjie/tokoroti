import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Navigation } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

const MENU_LINKS = [
  { href: "#terlaris", label: "Favorit Keluarga" },
  { href: "#acara", label: "Momen & Acara" },
  { href: "#katalog", label: `Menu Kue (${PRODUCTS.length} Pilihan)` },
  { href: "#ulasan", label: "Ulasan Pelanggan" },
] as const;

const INFO_LINKS = [
  { href: "#komunitas", label: "Komunitas & Marketplace" },
  { href: BAKERY_INFO.address.googleMapsUrl, label: "Google Maps", external: true },
] as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Airy, warm bakery footer in Deep Roasted Espresso (#1E1510) + Warm Cream (#FFF1E0) + Bakery Orange (#EA580C):
 * Harmonizes with the chocolate-brown & golden tones of Jenju Bakery's real logo while keeping mobile super spacious.
 */
export function LocationFooter() {
  const waUrl = buildWhatsAppUrl(
    `Halo ${BAKERY_INFO.brandName}, saya ingin bertanya tentang menu kue dan pemesanan.`,
    BAKERY_INFO.contact.publicWhatsAppNumber
  );

  return (
    <footer
      id="lokasi"
      aria-labelledby="footer-location-heading"
      className="scroll-mt-24 border-t-[3px] border-bakery-orange bg-[#1E1510] text-[#F5EAE0]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-11 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8">
        {/* Top Row: Real Jenju Bakery Logo + Clean Social Action Icons (Milk Bar Rhythm) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3.5">
            <div className="inline-flex rounded-2xl bg-white px-4 py-2 shadow-sm">
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={520}
                height={439}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </div>
            <div>
              <h2
                id="footer-location-heading"
                className="font-display text-base font-black tracking-wide text-cream uppercase sm:text-lg"
              >
                {BAKERY_INFO.brandName}
              </h2>
              <p className="text-xs text-[#CBB8A6]">
                Dapur Kue Rumahan Keluarga &middot; Sejak {BAKERY_INFO.foundedYear}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={BAKERY_INFO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BAKERY_INFO.contact.instagramHandle}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/6 text-cream transition-colors hover:border-bakery-orange hover:bg-bakery-orange hover:text-white"
            >
              <InstagramIcon className="h-4.5 w-4.5" />
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Jenju Bakery 0822-1367-6768"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/6 text-cream transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <a
              href={BAKERY_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka Google Maps Jenju Bakery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/6 text-cream transition-colors hover:border-bakery-orange hover:bg-bakery-orange hover:text-white"
            >
              <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Main Content: Airy 2-Column Nav on Mobile + Clean Store Info (Spacious & Uncluttered!) */}
        <div className="mt-8 grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-10">
          {/* 2-Column Clean Links (Exact Milk Bar Mobile Rhythm) */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:gap-8">
            <div>
              <h3 className="font-display text-xs font-black tracking-widest text-cream uppercase">
                Menu Kami
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#E2D2C3]">
                {MENU_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-orange-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-black tracking-widest text-cream uppercase">
                Informasi
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#E2D2C3]">
                {INFO_LINKS.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-orange-400"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        className="transition-colors hover:text-orange-400"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-orange-400"
                  >
                    Chat WhatsApp
                  </a>
                </li>
                {IS_DEMO_MODE ? (
                  <li>
                    <Link
                      href="/demo-owner"
                      className="transition-colors hover:text-orange-400"
                    >
                      Mode Owner
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          {/* Store Location & Operating Hours (Clean, Zero Heavy Nested Boxes) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
            <div>
              <h3 className="flex items-center gap-2 font-display text-xs font-black tracking-widest text-cream uppercase">
                <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                <span>Alamat Toko</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E2D2C3]">
                <strong className="font-bold text-white">
                  {BAKERY_INFO.address.street}
                </strong>
                <br />
                {BAKERY_INFO.address.area}, {BAKERY_INFO.address.city}
              </p>

              <a
                href={BAKERY_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-bakery-orange px-4 py-2 font-display text-[11px] font-black tracking-widest text-white uppercase transition-colors hover:bg-bakery-orange-hover"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Buka Google Maps</span>
              </a>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-display text-xs font-black tracking-widest text-cream uppercase">
                <Clock className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                <span>Jam Buka &amp; Pengiriman</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#E2D2C3]">
                <li className="flex items-center justify-between gap-2">
                  <span>{BAKERY_INFO.operatingHours.weekdayLabel}</span>
                  <span className="price-idr tabular-nums font-bold text-white">
                    {BAKERY_INFO.operatingHours.weekdayHours}
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>{BAKERY_INFO.operatingHours.holidayLabel}</span>
                  <span className="price-idr tabular-nums font-bold text-white">
                    {BAKERY_INFO.operatingHours.holidayHours}
                  </span>
                </li>
              </ul>
              <p className="mt-2.5 text-xs leading-relaxed text-[#B9A491]">
                Kurir Instan &amp; Sameday tersedia setiap hari termasuk Minggu.
                Pengiriman Reguler Senin–Sabtu.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Minimal Legal Bar */}
        <div className="mt-9 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#B9A491]">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {BAKERY_INFO.brandName} (dulu{" "}
              {BAKERY_INFO.formerName})
            </span>
            <span aria-hidden="true">|</span>
            <span>Taman Poris Gaga, Tangerang</span>
            <span aria-hidden="true">|</span>
            <span>100% Halal &amp; Tanpa Pengawet</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
