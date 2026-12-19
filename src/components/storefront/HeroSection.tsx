import { ArrowDown, Clock, MapPin, Sparkles } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { formatIDR } from "@/lib/formatters";
import { ProductImage } from "@/components/shared/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface HeroSectionProps {
  hasHeroImage?: boolean;
}

export function HeroSection({ hasHeroImage = false }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F6EFE4] to-[#FAF7F2]"
    >
      {/* Subtle decorative warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#F5E9DF] opacity-70 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Copy Column */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="soft" className="gap-1.5 px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resep Rumahan Tangerang Sejak {BAKERY_INFO.foundedYear}</span>
            </Badge>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-3xl font-bold leading-[1.16] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem]"
          >
            Fresh Baked Setiap Hari Sejak 2015 — Halal &amp; Tanpa Pengawet
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base sm:leading-relaxed">
            Bika Ambon Medan bersarang lembut dan aneka bolu rumahan khas{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              {BAKERY_INFO.brandName}
            </span>{" "}
            langsung dari dapur{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              Taman Poris Gaga, Cipondoh
            </span>
            . Pesan langsung lewat website lebih hangat dan{" "}
            <span className="font-semibold text-[var(--wa-green)]">
              hemat Rp6.000–Rp14.000/kotak
            </span>{" "}
            dibanding marketplace.
          </p>

          {/* Primary Single High-Contrast CTA */}
          <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:items-center">
            <Button
              asChild
              variant="default"
              size="lg"
              className="w-full shadow-sm sm:w-auto sm:px-8"
            >
              <a href="#katalog">
                <span>Lihat Menu &amp; Pesan</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>

          {/* Warm Practical Micro-Info */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className="h-3.5 w-3.5 text-[var(--accent-caramel)]"
                aria-hidden="true"
              />
              <span>Buka tiap hari mulai 06.30 WIB</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="h-3.5 w-3.5 text-[var(--accent-caramel)]"
                aria-hidden="true"
              />
              <span>Taman Poris Gaga · Pickup &amp; Kurir Instan</span>
            </span>
          </div>
        </div>

        {/* Right Featured Showcase Visual (Locked Ratio, Warm Editorial Fallback) */}
        <div className="w-full lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-2.5 shadow-md sm:p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-[5/4]">
              {hasHeroImage ? (
                <ProductImage
                  name="Bika Ambon Medan hangat khas Jenju Bakery"
                  categoryLabel="Signature Best Seller"
                  placeholder={{
                    from: "#F6E8D0",
                    to: "#DFB986",
                    accent: "#8C471E",
                    icon: "cake",
                  }}
                  src="/images/products/bika-sedang.webp"
                  hasLocalImage
                  size="lg"
                  aspectClassName="aspect-[4/3] sm:aspect-[5/4]"
                  className="h-full w-full"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Ilustrasi unggulan Bika Ambon Medan dan Bolu Marmer fresh baked Jenju Bakery"
                  className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F6E8D0] via-[#EDD5B1] to-[#DFB986] p-6 text-center select-none"
                >
                  {/* Editorial double-frame accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-lg border border-white/55"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -left-10 h-40 w-40 rounded-full bg-white/30 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-[#A85A2A]/15 blur-2xl"
                  />

                  {/* Signature Bika Ambon & Bolu Editorial Emblem */}
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/70 shadow-sm ring-1 ring-white/80 backdrop-blur-xs sm:h-24 sm:w-24">
                      <svg
                        viewBox="0 0 96 96"
                        fill="none"
                        aria-hidden="true"
                        className="h-16 w-16 sm:h-20 sm:w-20"
                      >
                        <rect
                          x="16"
                          y="32"
                          width="64"
                          height="40"
                          rx="10"
                          fill="#A85A2A"
                          fillOpacity="0.16"
                          stroke="#8C471E"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M16 45H80"
                          stroke="#8C471E"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle cx="30" cy="55" r="2.6" fill="#8C471E" fillOpacity="0.65" />
                        <circle cx="41" cy="61" r="2.6" fill="#8C471E" fillOpacity="0.65" />
                        <circle cx="53" cy="55" r="2.6" fill="#8C471E" fillOpacity="0.65" />
                        <circle cx="65" cy="61" r="2.6" fill="#8C471E" fillOpacity="0.65" />
                        <circle cx="47" cy="51" r="2" fill="#8C471E" fillOpacity="0.5" />
                        <path
                          d="M36 25C36 21 38.5 18 41 18M48 23C48 18.5 51 15 54 15M60 25C60 21.5 62 19 64.5 19"
                          stroke="#A85A2A"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6E4325] uppercase">
                        Signature Best Seller
                      </p>
                      <p className="mt-0.5 font-display text-xl font-bold text-[#2B1E16] sm:text-2xl">
                        Bika Ambon Medan
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#6E5D52]">
                        Bersarang Lembut · Wangi Daun Jeruk &amp; Serai
                      </p>
                    </div>
                  </div>

                  {/* Top-Left Heritage Stamp */}
                  <div className="absolute top-4 left-4 z-10">
                    <Badge variant="bestseller" className="px-2.5 py-1">
                      Best Seller #1
                    </Badge>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Direct Price Comparison Strip */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--bg-cream)] px-3.5 py-2.5">
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Bika Ambon Sedang (17×17 cm)
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  Harga pesan langsung dari dapur kami
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-baseline justify-end gap-1.5">
                  <span className="price-idr tabular-nums text-base font-bold text-[var(--text-primary)]">
                    {formatIDR(72000)}
                  </span>
                  <span className="price-idr tabular-nums text-xs text-[var(--text-muted)] line-through">
                    {formatIDR(80000)}
                  </span>
                </div>
                <p className="price-idr tabular-nums text-[11px] font-semibold text-[var(--wa-green)]">
                  Hemat {formatIDR(8000)} vs marketplace
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
