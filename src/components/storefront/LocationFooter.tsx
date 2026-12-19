import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";

interface OfficialChannelLink {
  id: string;
  name: string;
  meta: string;
  href: string;
}

const OFFICIAL_CHANNELS: readonly OfficialChannelLink[] = [
  {
    id: "instagram",
    name: `Instagram ${BAKERY_INFO.contact.instagramHandle}`,
    meta: "Katalog harian & hampers",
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
      className="scroll-mt-24 bg-[#191410] text-[#F2ECE2] sm:scroll-mt-28"
    >
      {/* 1. Architectural Delivery Schedule Ledger */}
      <div className="border-b border-white/12">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[#DFC498] uppercase sm:text-[11px]">
                Layanan Pengambilan &amp; Pengiriman
              </p>
              <h2
                id="location-footer-heading"
                className="mt-2 font-display text-3xl font-normal tracking-tight text-[#FAF6EF] sm:text-4xl"
              >
                Jadwal Pengiriman &amp; Lokasi Dapur
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#C2B6A8]">
              Kurir Instan &amp; Sameday tersedia setiap hari termasuk Minggu.
              Pengiriman Reguler setiap Senin–Sabtu.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-white/12 border-y border-white/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {BAKERY_INFO.deliverySchedules.map((schedule, index) => (
              <div
                key={schedule.method}
                className={`py-5 sm:px-5 sm:py-6 first:sm:pl-0 last:lg:pr-0 ${
                  index >= 2 ? "sm:border-t sm:border-white/12 lg:border-t-0" : ""
                } ${index % 2 === 1 ? "sm:border-l sm:border-white/12" : ""}`}
              >
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#B8935E] uppercase">
                  0{index + 1} · {schedule.label}
                </p>
                <p className="mt-2 text-xs font-medium text-[#FAF6EF]">
                  {schedule.availability}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B8ACA0]">
                  {schedule.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Maison Address, Hours & Minimalist Official Links Hub */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Maison Identity, Address & Hours */}
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[0.14em] text-[#FAF6EF] uppercase sm:text-3xl">
              {BAKERY_INFO.brandName}
            </p>
            <p className="mt-1 font-display text-sm italic text-[#DFC498]">
              Sebelumnya {BAKERY_INFO.formerName} · Est.{" "}
              {BAKERY_INFO.foundedYear}
            </p>

            <div className="mt-7 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B8935E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#B8ACA0] uppercase">
                    Alamat Dapur &amp; Pickup
                  </p>
                  <p className="mt-1 leading-relaxed text-[#FAF6EF]">
                    {BAKERY_INFO.address.full}
                  </p>
                  <a
                    href={BAKERY_INFO.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex min-h-11 items-center gap-1.5 border-b border-[#B8935E] pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#DFC498] uppercase transition-colors hover:border-white hover:text-white"
                  >
                    <span>Buka di Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/10 pt-5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B8935E]"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#B8ACA0] uppercase">
                    Jam Operasional
                  </p>
                  <dl className="mt-2 space-y-1.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#C2B6A8]">
                        {BAKERY_INFO.operatingHours.weekdayLabel}
                      </dt>
                      <dd className="price-idr tabular-nums font-medium text-[#FAF6EF]">
                        {BAKERY_INFO.operatingHours.weekdayHours}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#C2B6A8]">
                        {BAKERY_INFO.operatingHours.holidayLabel}
                      </dt>
                      <dd className="price-idr tabular-nums font-medium text-[#FAF6EF]">
                        {BAKERY_INFO.operatingHours.holidayHours}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Minimalist Official Channels Directory (Linktree Replacement) */}
          <div className="lg:col-span-7">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#DFC498] uppercase">
              Kanal Resmi {BAKERY_INFO.brandName}
            </p>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#C2B6A8] sm:text-sm">
              Seluruh platform resmi kami dalam satu direktori. Untuk harga
              paling hemat tanpa potongan admin marketplace, pesan langsung
              melalui website ini.
            </p>

            <nav
              aria-label="Tautan kanal resmi Jenju Bakery"
              className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2"
            >
              {OFFICIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center justify-between border-b border-white/12 py-3 transition-colors hover:border-[#B8935E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8935E]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-sm font-medium text-[#FAF6EF] transition-colors group-hover:text-[#DFC498]">
                      {channel.name}
                    </p>
                    <p className="text-[11px] text-[#A99D90]">{channel.meta}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#B8935E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* 3. Copyright Strip (Generous bottom padding so FloatingCartBar never overlaps) */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/12 pt-6 pb-20 text-center text-[11px] text-[#A99D90] sm:flex-row sm:pb-24 sm:text-left">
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
