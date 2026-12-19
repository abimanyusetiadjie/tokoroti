import {
  Clock,
  ExternalLink,
  MapPin,
  Package,
  ShoppingBag,
  Store,
  Truck,
  UtensilsCrossed,
  Zap,
} from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import type { DeliveryMethod } from "@/types";
import { Button } from "@/components/ui/button";

function DeliveryMethodIcon({ method }: { method: DeliveryMethod }) {
  switch (method) {
    case "PICKUP":
      return (
        <Store
          className="h-5 w-5 text-[var(--accent-caramel)]"
          aria-hidden="true"
        />
      );
    case "INSTANT":
      return (
        <Zap
          className="h-5 w-5 text-[var(--accent-caramel)]"
          aria-hidden="true"
        />
      );
    case "SAMEDAY":
      return (
        <Truck
          className="h-5 w-5 text-[var(--accent-caramel)]"
          aria-hidden="true"
        />
      );
    case "REGULER":
      return (
        <Package
          className="h-5 w-5 text-[var(--accent-caramel)]"
          aria-hidden="true"
        />
      );
  }
}

interface OfficialChannelLink {
  id: string;
  name: string;
  subtitle: string;
  href: string;
  icon: "instagram" | "marketplace" | "food";
}

const OFFICIAL_CHANNELS: readonly OfficialChannelLink[] = [
  {
    id: "instagram",
    name: `Instagram ${BAKERY_INFO.contact.instagramHandle}`,
    subtitle: "Update menu harian & hampers",
    href: BAKERY_INFO.contact.instagramUrl,
    icon: "instagram",
  },
  {
    id: "shopee",
    name: "Shopee",
    subtitle: "4.9★ · 28 produk aktif",
    href: BAKERY_INFO.marketplaceLinks.shopeeUrl,
    icon: "marketplace",
  },
  {
    id: "tokopedia",
    name: "Tokopedia",
    subtitle: "5.0★ · 5.161+ terjual",
    href: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
    icon: "marketplace",
  },
  {
    id: "gofood",
    name: "GoFood",
    subtitle: "5.0★ · 700+ penilaian rasa enak",
    href: BAKERY_INFO.marketplaceLinks.gofoodUrl,
    icon: "food",
  },
  {
    id: "grabfood",
    name: "GrabFood",
    subtitle: "Pesan antar area Tangerang",
    href: BAKERY_INFO.marketplaceLinks.grabfoodUrl,
    icon: "food",
  },
  {
    id: "shopeefood",
    name: "ShopeeFood",
    subtitle: "Pesan antar cepat Cipondoh",
    href: BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
    icon: "food",
  },
] as const;

function ChannelIcon({ icon }: { icon: OfficialChannelLink["icon"] }) {
  switch (icon) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-4 w-4 text-[var(--accent-caramel)]"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "marketplace":
      return (
        <ShoppingBag
          className="h-4 w-4 text-[var(--accent-caramel)]"
          aria-hidden="true"
        />
      );
    case "food":
      return (
        <UtensilsCrossed
          className="h-4 w-4 text-[var(--accent-caramel)]"
          aria-hidden="true"
        />
      );
  }
}

export function LocationFooter() {
  return (
    <footer
      id="lokasi"
      aria-labelledby="location-footer-heading"
      className="scroll-mt-24 border-t border-[var(--border-warm)] bg-[var(--bg-cream)] pt-14 pb-28 sm:scroll-mt-28 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Clear Delivery Schedule Section */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--accent-caramel)] uppercase">
              Pengiriman &amp; Pengambilan
            </p>
            <h2
              id="location-footer-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Jadwal Pengiriman &amp; Lokasi Dapur {BAKERY_INFO.brandName}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Kurir Instan &amp; Sameday tersedia setiap hari termasuk hari
              Minggu. Pengiriman Reguler tersedia setiap Senin–Sabtu.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {BAKERY_INFO.deliverySchedules.map((schedule) => (
              <div
                key={schedule.method}
                className="flex flex-col rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-4 shadow-2xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
                  <DeliveryMethodIcon method={schedule.method} />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                  {schedule.label}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[var(--accent-caramel)]">
                  {schedule.availability}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {schedule.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Address / Hours + Minimalist Official Links Hub (Linktree Replacement) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Address & Hours Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-6 shadow-2xs lg:col-span-6">
            <div>
              <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                {BAKERY_INFO.brandName}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Sebelumnya {BAKERY_INFO.formerName} · Berdiri sejak{" "}
                {BAKERY_INFO.foundedYear}
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                      Alamat Toko &amp; Pickup
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                      {BAKERY_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                      Jam Operasional
                    </p>
                    <dl className="mt-1.5 space-y-1 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="text-[var(--text-secondary)]">
                          {BAKERY_INFO.operatingHours.weekdayLabel}
                        </dt>
                        <dd className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                          {BAKERY_INFO.operatingHours.weekdayHours}
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="text-[var(--text-secondary)]">
                          {BAKERY_INFO.operatingHours.holidayLabel}
                        </dt>
                        <dd className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                          {BAKERY_INFO.operatingHours.holidayHours}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Button asChild variant="default" size="default" className="sm:flex-1">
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

          {/* Official Links Hub (Linktree Replacement) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-6 shadow-2xs lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--accent-caramel)] uppercase">
                Kanal Resmi
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                Temukan {BAKERY_INFO.brandName} di Platform Favorit Anda
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                Seluruh kanal resmi kami dalam satu halaman. Untuk harga paling
                hemat tanpa biaya admin platform, pesan langsung melalui katalog
                website ini.
              </p>

              <nav
                aria-label="Tautan kanal resmi Jenju Bakery"
                className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {OFFICIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-12 items-center justify-between gap-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/55 px-3.5 py-2.5 transition-colors hover:border-[var(--accent-caramel)]/50 hover:bg-[var(--accent-soft)]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] ring-1 ring-[var(--border-warm)]">
                        <ChannelIcon icon={channel.icon} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                          {channel.name}
                        </p>
                        <p className="truncate text-[11px] text-[var(--text-secondary)]">
                          {channel.subtitle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-caramel)]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* 3. Copyright Bottom Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[var(--border-warm)] pt-6 text-center text-xs text-[var(--text-secondary)] sm:flex-row sm:text-left">
          <p>
            &copy; {BAKERY_INFO.foundedYear}–2026{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              {BAKERY_INFO.brandName}
            </span>{" "}
            (sebelumnya {BAKERY_INFO.formerName}). Seluruh hak cipta dilindungi.
          </p>
          <p>Taman Poris Gaga, Cipondoh, Kota Tangerang · 100% Halal</p>
        </div>
      </div>
    </footer>
  );
}
