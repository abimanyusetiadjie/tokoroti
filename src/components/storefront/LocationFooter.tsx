import Image from "next/image";
import { Clock, ExternalLink, MapPin, Navigation, Truck } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { Button } from "@/components/ui/button";

const OFFICIAL_CHANNELS = [
  {
    name: `Instagram ${BAKERY_INFO.contact.instagramHandle}`,
    subtitle: "Update kue harian & hampers",
    href: BAKERY_INFO.contact.instagramUrl,
  },
  {
    name: "Tokopedia",
    subtitle: "5.0★ · 5.161+ terjual",
    href: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
  },
  {
    name: "Shopee",
    subtitle: "Toko resmi Jenju Bakery",
    href: BAKERY_INFO.marketplaceLinks.shopeeUrl,
  },
  {
    name: "GoFood",
    subtitle: "5.0★ · Pesan cepat",
    href: BAKERY_INFO.marketplaceLinks.gofoodUrl,
  },
  {
    name: "GrabFood",
    subtitle: "Pengiriman instan area Tangerang",
    href: BAKERY_INFO.marketplaceLinks.grabfoodUrl,
  },
  {
    name: "ShopeeFood",
    subtitle: "Promo ongkir harian",
    href: BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
  },
] as const;

export function LocationFooter() {
  return (
    <footer
      id="lokasi"
      aria-labelledby="footer-location-heading"
      className="scroll-mt-36 bg-forest text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Real Jenju Bakery Logo in Crisp White Badge + Address & Maps CTA */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-xl bg-white px-4 py-2.5 shadow-sm">
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={520}
                height={439}
                className="h-12 w-auto object-contain"
              />
            </div>

            <h2
              id="footer-location-heading"
              className="mt-5 font-display text-xl font-black tracking-tight text-cream uppercase"
            >
              Kunjungi Toko Kami
            </h2>

            <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-emerald-100/90">
              <MapPin
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-bakery-orange"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-white">
                  {BAKERY_INFO.address.street}
                </p>
                <p>
                  {BAKERY_INFO.address.area}, {BAKERY_INFO.address.city}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <Button
                asChild
                variant="orange"
                size="default"
                className="w-full font-display text-xs font-extrabold tracking-widest uppercase sm:w-auto"
              >
                <a
                  href={BAKERY_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Buka di Google Maps</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Column 2: Jam Operasional & Jadwal Pengiriman */}
          <div className="lg:col-span-4">
            <h3 className="flex items-center gap-2 font-display text-sm font-black tracking-widest text-cream uppercase">
              <Clock className="h-4 w-4 text-bakery-orange" aria-hidden="true" />
              <span>Jam Operasional</span>
            </h3>

            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-lg bg-white/8 px-3.5 py-2.5">
                <dt className="text-emerald-100/85">
                  {BAKERY_INFO.operatingHours.weekdayLabel}
                </dt>
                <dd className="price-idr tabular-nums font-bold text-white">
                  {BAKERY_INFO.operatingHours.weekdayHours}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg bg-white/8 px-3.5 py-2.5">
                <dt className="text-emerald-100/85">
                  {BAKERY_INFO.operatingHours.holidayLabel}
                </dt>
                <dd className="price-idr tabular-nums font-bold text-white">
                  {BAKERY_INFO.operatingHours.holidayHours}
                </dd>
              </div>
            </dl>

            <h3 className="mt-6 flex items-center gap-2 font-display text-sm font-black tracking-widest text-cream uppercase">
              <Truck className="h-4 w-4 text-bakery-orange" aria-hidden="true" />
              <span>Jadwal Pengiriman</span>
            </h3>

            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-emerald-100/85">
              <li>
                <strong className="font-bold text-white">
                  Instant &amp; Sameday:
                </strong>{" "}
                Setiap hari termasuk Minggu (batas Sameday 14.00 WIB).
              </li>
              <li>
                <strong className="font-bold text-white">Reguler:</strong>{" "}
                Senin–Sabtu (khusus kue kering, hampers &amp; bolu tertentu).
              </li>
              <li>
                <strong className="font-bold text-white">Ambil di Toko:</strong>{" "}
                Bebas ongkir di Taman Poris Gaga sesuai jam buka.
              </li>
            </ul>
          </div>

          {/* Column 3: Official Social & Marketplace Hub */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-black tracking-widest text-cream uppercase">
              Tautan Resmi &amp; Marketplace
            </h3>
            <p className="mt-1.5 text-xs text-emerald-100/80">
              Pesan langsung di website ini lebih hemat Rp6.000–Rp14.000/kotak,
              atau kunjungi kanal resmi kami:
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {OFFICIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 flex-col justify-between rounded-xl border border-white/15 bg-white/7 px-3 py-2.5 transition-colors hover:border-bakery-orange hover:bg-white/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-xs font-bold text-white">
                      {channel.name}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-orange-300 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-0.5 truncate text-[11px] text-emerald-100/75">
                    {channel.subtitle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-emerald-100/75 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {BAKERY_INFO.brandName} (dulu{" "}
            {BAKERY_INFO.formerName}). Fresh Baked Sejak{" "}
            {BAKERY_INFO.foundedYear}.
          </p>
          <p>Taman Poris Gaga, Cipondoh, Kota Tangerang &middot; 100% Halal</p>
        </div>
      </div>
    </footer>
  );
}
