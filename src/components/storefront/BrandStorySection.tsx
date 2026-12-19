import { Award, ExternalLink, HeartHandshake, Sparkles, Tv } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { Badge } from "@/components/ui/badge";

export function BrandStorySection() {
  const featuredMedia = BAKERY_INFO.mediaCoverage[0];

  return (
    <section
      id="tentang-kami"
      aria-labelledby="brand-story-heading"
      className="scroll-mt-24 border-t border-[var(--border-warm)] bg-[var(--bg-surface)] py-14 sm:scroll-mt-28 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="soft" className="gap-1.5 px-3 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cerita Dapur Kami · Sejak {BAKERY_INFO.foundedYear}</span>
              </Badge>
            </div>

            <h2
              id="brand-story-heading"
              className="font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Dari {BAKERY_INFO.formerName} ke {BAKERY_INFO.brandName}: Resep
              Keluarga yang Dijaga Sejak {BAKERY_INFO.foundedYear}
            </h2>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base sm:leading-relaxed">
              <p>
                Berawal dari dapur rumahan sederhana bernama{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  {BAKERY_INFO.formerName}
                </span>{" "}
                di Taman Poris Gaga, Cipondoh pada tahun 2015, kami percaya
                bahwa kue rumahan terbaik lahir dari kesabaran dan bahan yang
                jujur. Dari loyang pertama Bika Ambon Medan hingga puluhan
                varian bolu hari ini, kepercayaan pelanggan Tangerang membawa
                kami tumbuh menjadi{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  {BAKERY_INFO.brandName}
                </span>
                .
              </p>
              <p>
                Setiap pagi mulai pukul 06.30 WIB, adonan dipanggang segar dalam
                batch terukur menggunakan mentega premium, telur segar, serta
                aroma daun jeruk, serai, dan pandan alami —{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  100% Halal dan sepenuhnya tanpa bahan pengawet
                </span>
                .
              </p>
            </div>

            {/* 3 Heritage Pillars */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/70 p-3 sm:p-4">
                <p className="price-idr tabular-nums font-display text-xl font-bold text-[var(--accent-caramel)] sm:text-2xl">
                  {BAKERY_INFO.foundedYear}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-primary)] sm:text-xs">
                  Tahun Berdiri
                </p>
                <p className="mt-0.5 hidden text-[11px] text-[var(--text-secondary)] sm:block">
                  Resep asli Cipondoh
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/70 p-3 sm:p-4">
                <p className="price-idr tabular-nums font-display text-xl font-bold text-[var(--wa-green)] sm:text-2xl">
                  100%
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-primary)] sm:text-xs">
                  Tanpa Pengawet
                </p>
                <p className="mt-0.5 hidden text-[11px] text-[var(--text-secondary)] sm:block">
                  Halal &amp; bahan premium
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/70 p-3 sm:p-4">
                <p className="price-idr tabular-nums font-display text-xl font-bold text-[var(--accent-caramel)] sm:text-2xl">
                  5.161+
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-primary)] sm:text-xs">
                  Terjual Online
                </p>
                <p className="mt-0.5 hidden text-[11px] text-[var(--text-secondary)] sm:block">
                  Rating 5.0★ Tokopedia
                </p>
              </div>
            </div>
          </div>

          {/* Local Media Highlight Column */}
          <div className="lg:col-span-5">
            {featuredMedia ? (
              <aside
                aria-label="Liputan media lokal Jenju Bakery"
                className="relative overflow-hidden rounded-2xl border border-[#E3CCB7] bg-gradient-to-br from-[#FAF7F2] via-[#F7EFE4] to-[#F3E3D1] p-6 shadow-xs sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#A85A2A]/10 blur-2xl"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="bestseller" className="gap-1.5 px-3 py-1">
                      <Tv className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Liputan Media · {featuredMedia.year}</span>
                    </Badge>
                    <Award
                      className="h-5 w-5 text-[var(--accent-caramel)]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-xs font-semibold tracking-wider text-[var(--accent-caramel)] uppercase">
                    {featuredMedia.publisher}
                  </p>

                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                    {featuredMedia.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {featuredMedia.summary}
                  </p>

                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#E3CCB7] bg-white/75 px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                    <HeartHandshake
                      className="h-4 w-4 shrink-0 text-[var(--accent-caramel)]"
                      aria-hidden="true"
                    />
                    <span>
                      Dipercaya pelanggan dari Tangerang hingga Jabodetabek
                      untuk suguhan keluarga, arisan, dan hampers hari raya.
                    </span>
                  </div>

                  <a
                    href={featuredMedia.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] sm:text-sm"
                  >
                    <span>Referensi Liputan Pemkot Tangerang</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
