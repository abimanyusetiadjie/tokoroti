import Image from "next/image";

import { BAKERY_INFO } from "@/data/bakery-info";

const STORY_STATS = [
  { value: "2015", label: "Dapur Keluarga" },
  { value: "28 Menu", label: "Kue & Hampers" },
  { value: "0%", label: "Pengawet" },
] as const;

export function BrandStorySection() {
  return (
    <section
      id="tentang-kami"
      aria-labelledby="story-heading"
      className="scroll-mt-24 w-full bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left: Rounded Warm Kitchen Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white shadow-sm sm:aspect-[5/4]">
              <Image
                src="/images/products/bolu-karamel.webp"
                alt="Bolu Karamel Sarang Semut asli Jenju Bakery yang baru matang dan dipotong hangat"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Centered on Mobile (like Milk Bar "HEY, NICE TO TREAT YOU."), Left-Aligned on Desktop */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 font-display text-[11px] font-black tracking-widest text-bakery-orange uppercase shadow-2xs">
              Cerita Dapur Keluarga &middot; Sejak {BAKERY_INFO.foundedYear}
            </span>

            <h2
              id="story-heading"
              className="mt-3.5 font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
            >
              Hangatnya Resep Keluarga Dari {BAKERY_INFO.formerName} Hingga{" "}
              {BAKERY_INFO.brandName}
            </h2>

            <div className="mx-auto mt-3.5 max-w-lg space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:mx-0">
              <p>
                Berawal dari dapur rumahan sederhana di{" "}
                <strong className="font-bold text-forest">
                  Taman Poris Gaga, Cipondoh
                </strong>{" "}
                pada tahun 2015 dengan nama{" "}
                <strong className="font-bold text-forest">Biengo Bakery</strong>
                , kami selalu memegang satu prinsip: hanya menyajikan kue yang
                tenang kami berikan kepada anak-anak dan orang tua kami sendiri
                — 100% Halal, tanpa bahan pengawet, dan memakai bahan jujur.
              </p>
              <p>
                Setiap pagi mulai pukul{" "}
                <strong className="font-bold text-forest">06.30 WIB</strong>,
                aroma Bika Ambon Medan, Bolu Marmer, Bolu Karamel, dan Brownies
                Almond hangat memenuhi dapur kami, siap menemani sarapan, teh
                sore, hingga momen berkumpul bersama keluarga.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
              {STORY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-forest/15 bg-white px-2.5 py-3 text-center"
                >
                  <p className="price-idr tabular-nums font-display text-lg font-black text-forest sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-secondary)] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
