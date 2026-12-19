import { ArrowUpRight } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";

export function BrandStorySection() {
  const featuredMedia = BAKERY_INFO.mediaCoverage[0];

  return (
    <section
      id="tentang-kami"
      aria-labelledby="brand-story-heading"
      className="scroll-mt-24 border-y border-[var(--border-warm)] bg-[var(--bg-linen)] py-20 sm:scroll-mt-28 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Kinfolk-Style Heritage Kitchen Photograph */}
          <div className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--bg-placeholder)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial/story-atelier.webp"
                  alt="Dapur rumahan Jenju Bakery Taman Poris Gaga dengan Bolu Marmer baru matang, telur segar, mentega, dan daun pandan"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 border border-white/40"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] tracking-[0.06em] text-[var(--text-secondary)]">
                <span>Dapur Taman Poris Gaga, Cipondoh</span>
                <span className="font-display italic">
                  Fresh Baked · Est. {BAKERY_INFO.foundedYear}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right: Poised Heritage Narrative + Editorial Press Quote */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[var(--accent-gold)]"
              />
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase sm:text-[11px]">
                Warisan Dapur · {BAKERY_INFO.foundedYear} — Sekarang
              </p>
            </div>

            <h2
              id="brand-story-heading"
              className="mt-4 font-display text-3xl font-normal leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Dari {BAKERY_INFO.formerName} Menjadi{" "}
              <em className="italic text-[var(--accent-caramel)]">
                {BAKERY_INFO.brandName}
              </em>
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-[1.8] text-[var(--text-secondary)] sm:text-base">
              <p>
                Berawal dari dapur rumahan sederhana bernama{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  {BAKERY_INFO.formerName}
                </span>{" "}
                di Taman Poris Gaga pada tahun 2015, setiap loyang kami lahir
                dari kesabaran dan resep keluarga yang jujur — tanpa jalan
                pintas, tanpa bahan pengawet, 100% Halal.
              </p>
              <p>
                Setiap pagi mulai pukul 06.30 WIB, aroma daun jeruk, serai
                segar, pandan alami, dan mentega pilihan memenuhi dapur kami.
                Kepercayaan ribuan pelanggan setia membawa kami bertumbuh
                menjadi{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  {BAKERY_INFO.brandName}
                </span>
                .
              </p>
            </div>

            {/* Editorial Press Mention Pull-Quote (Zero Boxy Clutter) */}
            {featuredMedia ? (
              <blockquote className="mt-8 border-l-2 border-[var(--accent-gold)] pl-5">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--accent-caramel)] uppercase">
                  Liputan Media · {featuredMedia.publisher} ({featuredMedia.year})
                </p>
                <p className="mt-2 font-display text-xl italic leading-snug text-[var(--text-primary)] sm:text-2xl">
                  &ldquo;{featuredMedia.title}&rdquo;
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {featuredMedia.summary}
                </p>
                <a
                  href={featuredMedia.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase underline underline-offset-4 transition-colors hover:text-[var(--accent-caramel)]"
                >
                  <span>Referensi Berita Pemkot Tangerang</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </blockquote>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
