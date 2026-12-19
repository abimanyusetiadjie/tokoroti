import Image from "next/image";
import { Clock, ExternalLink, MapPin, Navigation, Truck } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { Button } from "@/components/ui/button";

const FOOTER_NAV_LINKS = [
  { href: "#terlaris", label: "Favorit Keluarga" },
  { href: "#katalog", label: "Semua Menu (28 Kue)" },
  { href: "#acara", label: "Momen & Acara" },
  { href: "#hampers", label: "Paket Hampers" },
  { href: "#cara-pesan", label: "Cara Pesan" },
  { href: "#tentang-kami", label: "Cerita Dapur Kami" },
] as const;

const OFFICIAL_CHANNELS = [
  {
    name: "Instagram",
    handle: BAKERY_INFO.contact.instagramHandle,
    href: BAKERY_INFO.contact.instagramUrl,
  },
  {
    name: "Tokopedia",
    handle: "5.0★ · 5.161+ terjual",
    href: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
  },
  {
    name: "Shopee",
    handle: "Toko Resmi",
    href: BAKERY_INFO.marketplaceLinks.shopeeUrl,
  },
  {
    name: "GoFood",
    handle: "5.0★ · Pesan Cepat",
    href: BAKERY_INFO.marketplaceLinks.gofoodUrl,
  },
  {
    name: "GrabFood",
    handle: "Area Tangerang",
    href: BAKERY_INFO.marketplaceLinks.grabfoodUrl,
  },
  {
    name: "ShopeeFood",
    handle: "Promo Ongkir",
    href: BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
  },
] as const;

export function LocationFooter() {
  return (
    <footer
      id="lokasi"
      aria-labelledby="footer-location-heading"
      className="scroll-mt-24 border-t-4 border-bakery-orange bg-[#134E4A] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-11 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Block 1: Brand Badge + Address + Orange Maps CTA */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-sm">
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={520}
                height={439}
                className="h-11 w-auto object-contain"
              />
            </div>

            <h2
              id="footer-location-heading"
              className="mt-4 font-display text-lg font-black tracking-tight text-cream uppercase sm:text-xl"
            >
              Mampir ke Toko &amp; Dapur Kami
            </h2>

            <div className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-teal-50">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-white">
                  {BAKERY_INFO.address.street}
                </p>
                <p className="text-teal-100/90">
                  {BAKERY_INFO.address.area}, {BAKERY_INFO.address.city}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <Button
                asChild
                variant="orange"
                size="default"
                className="w-full font-display text-xs font-black tracking-widest uppercase shadow-md sm:w-auto"
              >
                <a
                  href={BAKERY_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Petunjuk Arah Google Maps</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Block 2 & 3: Milk Bar-Style Clean 2-Column Side-by-Side Grid on Mobile (`JELAJAHI` | `KANAL RESMI`) */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-4 lg:gap-8">
            <div>
              <h3 className="font-display text-xs font-black tracking-widest text-cream uppercase sm:text-sm">
                Jelajahi
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-teal-50/90">
                {FOOTER_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-orange-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-black tracking-widest text-cream uppercase sm:text-sm">
                Kanal Resmi
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-teal-50/90">
                {OFFICIAL_CHANNELS.map((channel) => (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-300"
                    >
                      <span>{channel.name}</span>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 text-orange-300/90"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Block 4: Jam Buka & Jadwal Pengiriman */}
          <div className="lg:col-span-4">
            <h3 className="flex items-center gap-2 font-display text-xs font-black tracking-widest text-cream uppercase sm:text-sm">
              <Clock className="h-4 w-4 text-orange-400" aria-hidden="true" />
              <span>Jam Buka Toko</span>
            </h3>

            <dl className="mt-3 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/8 px-3.5 py-2.5">
                <dt className="text-teal-100">
                  {BAKERY_INFO.operatingHours.weekdayLabel}
                </dt>
                <dd className="price-idr tabular-nums font-bold text-white">
                  {BAKERY_INFO.operatingHours.weekdayHours}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/8 px-3.5 py-2.5">
                <dt className="text-teal-100">
                  {BAKERY_INFO.operatingHours.holidayLabel}
                </dt>
                <dd className="price-idr tabular-nums font-bold text-white">
                  {BAKERY_INFO.operatingHours.holidayHours}
                </dd>
              </div>
            </dl>

            <h3 className="mt-5 flex items-center gap-2 font-display text-xs font-black tracking-widest text-cream uppercase sm:text-sm">
              <Truck className="h-4 w-4 text-orange-400" aria-hidden="true" />
              <span>Info Pengiriman</span>
            </h3>

            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-teal-100/90">
              <li>
                <strong className="font-bold text-white">
                  Instant &amp; Sameday:
                </strong>{" "}
                Setiap hari termasuk Minggu (batas Sameday 14.00 WIB).
              </li>
              <li>
                <strong className="font-bold text-white">Reguler:</strong>{" "}
                Senin–Sabtu · <strong className="font-bold text-white">Ambil di Toko:</strong> Bebas ongkir.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip (Clean Pipe-Separated like Milk Bar Mobile!) */}
        <div className="mt-9 border-t border-white/15 pt-5 text-xs leading-relaxed text-teal-100/80">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {BAKERY_INFO.brandName} (dulu{" "}
              {BAKERY_INFO.formerName})
            </span>
            <span aria-hidden="true">|</span>
            <span>Dapur Rumahan Sejak {BAKERY_INFO.foundedYear}</span>
            <span aria-hidden="true">|</span>
            <span>100% Halal &amp; Tanpa Pengawet</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
