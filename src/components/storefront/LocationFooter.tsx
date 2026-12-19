import {
  Clock,
  ExternalLink,
  MapPin,
  Package,
  Store,
  Truck,
  Zap,
} from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import type { DeliveryMethod } from "@/types";
import { Button } from "@/components/ui/button";

function DeliveryIcon({ method }: { method: DeliveryMethod }) {
  switch (method) {
    case "PICKUP":
      return <Store className="h-4 w-4 text-amber-400" aria-hidden="true" />;
    case "INSTANT":
      return <Zap className="h-4 w-4 text-amber-400" aria-hidden="true" />;
    case "SAMEDAY":
      return <Truck className="h-4 w-4 text-amber-400" aria-hidden="true" />;
    case "REGULER":
      return <Package className="h-4 w-4 text-amber-400" aria-hidden="true" />;
  }
}

const OFFICIAL_CHANNELS = [
  {
    id: "instagram",
    name: `Instagram ${BAKERY_INFO.contact.instagramHandle}`,
    meta: "Update menu & hampers",
    href: BAKERY_INFO.contact.instagramUrl,
  },
  {
    id: "shopee",
    name: "Shopee",
    meta: "4.9★ · 28 produk aktif",
    href: BAKERY_INFO.marketplaceLinks.shopeeUrl,
  },
  {
    id: "tokopedia",
    name: "Tokopedia",
    meta: "5.0★ · 5.161+ terjual",
    href: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
  },
  {
    id: "gofood",
    name: "GoFood",
    meta: "5.0★ · 700+ penilaian",
    href: BAKERY_INFO.marketplaceLinks.gofoodUrl,
  },
  {
    id: "grabfood",
    name: "GrabFood",
    meta: "Pesan antar Tangerang",
    href: BAKERY_INFO.marketplaceLinks.grabfoodUrl,
  },
  {
    id: "shopeefood",
    name: "ShopeeFood",
    meta: "Pesan antar Cipondoh",
    href: BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
  },
] as const;

export function LocationFooter() {
  return (
    <footer
      id="lokasi"
      aria-labelledby="location-footer-heading"
      className="scroll-mt-24 bg-stone-900 text-stone-200 sm:scroll-mt-28"
    >
      {/* 1. Delivery Schedule */}
      <div className="border-b border-stone-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <h2
            id="location-footer-heading"
            className="text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            Jadwal Pengiriman &amp; Lokasi Toko
          </h2>
          <p className="mt-1 text-sm text-stone-400">
            Kurir Instan &amp; Sameday tersedia setiap hari termasuk Minggu.
            Pengiriman Reguler tersedia Senin–Sabtu.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BAKERY_INFO.deliverySchedules.map((schedule) => (
              <div
                key={schedule.method}
                className="rounded-xl border border-stone-800 bg-stone-800/40 p-4"
              >
                <div className="flex items-center gap-2">
                  <DeliveryIcon method={schedule.method} />
                  <h3 className="text-sm font-bold text-white">
                    {schedule.label}
                  </h3>
                </div>
                <p className="mt-2 text-xs font-semibold text-amber-400">
                  {schedule.availability}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-400">
                  {schedule.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Address, Hours & Official Channels */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Address & Hours */}
          <div className="lg:col-span-5">
            <p className="text-lg font-extrabold tracking-tight text-white">
              {BAKERY_INFO.brandName}
            </p>
            <p className="mt-0.5 text-xs text-stone-400">
              Sebelumnya {BAKERY_INFO.formerName} · Sejak{" "}
              {BAKERY_INFO.foundedYear}
            </p>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-stone-400">
                    Alamat Toko &amp; Pickup
                  </p>
                  <p className="mt-0.5 leading-relaxed text-stone-100">
                    {BAKERY_INFO.address.full}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <p className="text-xs font-semibold text-stone-400">
                    Jam Operasional
                  </p>
                  <dl className="mt-1 space-y-1 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-stone-400">
                        {BAKERY_INFO.operatingHours.weekdayLabel}
                      </dt>
                      <dd className="price-idr tabular-nums font-semibold text-white">
                        {BAKERY_INFO.operatingHours.weekdayHours}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-stone-400">
                        {BAKERY_INFO.operatingHours.holidayLabel}
                      </dt>
                      <dd className="price-idr tabular-nums font-semibold text-white">
                        {BAKERY_INFO.operatingHours.holidayHours}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <Button asChild variant="default" size="default">
                <a
                  href={BAKERY_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          {/* Official Links Hub */}
          <div className="lg:col-span-7">
            <h3 className="text-base font-bold text-white">
              Kanal Resmi {BAKERY_INFO.brandName}
            </h3>
            <p className="mt-1 text-xs text-stone-400 sm:text-sm">
              Temukan kami di media sosial dan platform pesan antar berikut, atau
              pesan langsung di website ini untuk harga lebih hemat.
            </p>

            <nav
              aria-label="Tautan kanal resmi Jenju Bakery"
              className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {OFFICIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-stone-800 bg-stone-800/50 px-3.5 py-2.5 transition-colors hover:border-amber-500/60 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {channel.name}
                    </p>
                    <p className="truncate text-xs text-stone-400">
                      {channel.meta}
                    </p>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-stone-400"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Copyright (Generous bottom padding so FloatingCartBar never covers text) */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-stone-800 pt-6 pb-20 text-center text-xs text-stone-400 sm:flex-row sm:pb-24 sm:text-left">
          <p>
            &copy; {BAKERY_INFO.foundedYear}–2026 {BAKERY_INFO.brandName} (dulu{" "}
            {BAKERY_INFO.formerName}). Seluruh hak cipta dilindungi.
          </p>
          <p>Taman Poris Gaga, Cipondoh, Kota Tangerang · 100% Halal</p>
        </div>
      </div>
    </footer>
  );
}
