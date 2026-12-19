import Image from "next/image";

import { BAKERY_INFO } from "@/data/bakery-info";

const STORY_STATS = [
  { value: "2015", label: "Berdiri di Tangerang" },
  { value: "28 SKU", label: "Kue, Roti & Hampers" },
  { value: "0%", label: "Bahan Pengawet" },
] as const;

export function BrandStorySection() {
  return (
    <section
      id="tentang-kami"
      aria-labelledby="story-heading"
      className="scroll-mt-36 w-full bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Rounded Warm Kitchen Photo (Milk Bar "HEY, NICE TO TREAT YOU." layout) */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white shadow-sm">
              <Image
                src="/images/editorial/story-atelier.webp"
                alt="Suasana dapur pemanggangan kue segar Jenju Bakery di Taman Poris Gaga"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Honest Indonesian Heritage Story */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 font-display text-[11px] font-black tracking-widest text-bakery-orange uppercase shadow-2xs">
              Tentang Kami &middot; Est. {BAKERY_INFO.foundedYear}
            </span>

            <h2
              id="story-heading"
              className="mt-4 font-display text-3xl leading-[1.06] font-black tracking-tight text-forest uppercase sm:text-4xl"
            >
              Dari Dapur Rumahan {BAKERY_INFO.formerName} Menjadi{" "}
              {BAKERY_INFO.brandName}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              <p>
                Berawal dari dapur keluarga di{" "}
                <strong className="font-bold text-forest">
                  Taman Poris Gaga, Cipondoh
                </strong>{" "}
                pada tahun 2015 dengan nama{" "}
                <strong className="font-bold text-forest">Biengo Bakery</strong>
                , kami tumbuh bersama pelanggan yang mencari kue rumahan yang
                jujur: bahan baku berkualitas, 100% Halal, dan tanpa bahan
                pengawet.
              </p>
              <p>
                Setiap pagi mulai pukul{" "}
                <strong className="font-bold text-forest">06.30 WIB</strong>,
                Bika Ambon Medan, Bolu Marmer, Bolu Karamel, dan Brownies Almond
                dipanggang segar dalam jumlah terjaga agar tiba di meja keluarga
                Anda dalam kondisi hangat dan lembut.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {STORY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-forest/15 bg-white px-3 py-3 text-center"
                >
                  <p className="price-idr tabular-nums font-display text-xl font-black text-forest sm:text-2xl">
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
