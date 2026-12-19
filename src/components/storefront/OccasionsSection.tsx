"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { CarouselTrackBar } from "@/components/storefront/CarouselTrackBar";
import type { CategoryFilterValue } from "@/components/storefront/CategoryTabs";

interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  targetCategory: CategoryFilterValue;
}

const OCCASIONS: readonly OccasionItem[] = [
  {
    id: "arisan",
    title: "Teman Teh & Arisan",
    subtitle:
      "Bolu Marmer, Bolu Tape & Bolu Karamel yang lembut untuk semua usia",
    image: "/images/editorial/occasion-arisan.webp",
    alt: "Keluarga dan kerabat menikmati potongan Bolu Marmer hangat di meja makan",
    targetCategory: "aneka-bolu",
  },
  {
    id: "oleh-oleh",
    title: "Buah Tangan Saudara",
    subtitle:
      "Bika Ambon Medan hangat dengan kotak rapi untuk berkunjung & silaturahmi",
    image: "/images/editorial/occasion-oleholeh.webp",
    alt: "Kotak Bika Ambon Medan Jenju Bakery bertali pita oranye untuk buah tangan keluarga",
    targetCategory: "bika-ambon",
  },
  {
    id: "hampers",
    title: "Hampers & Hari Raya",
    subtitle:
      "Paket Nastar Wijsman & kue pilihan lengkap dengan Kartu Ucapan (+Rp3.000)",
    image: "/images/editorial/occasion-hampers.webp",
    alt: "Paket hampers kue kering dan bolu rumahan Jenju Bakery untuk hari raya",
    targetCategory: "hampers-kue-kering",
  },
] as const;

export interface OccasionsSectionProps {
  onSelectCategory: (category: CategoryFilterValue) => void;
}

export function OccasionsSection({ onSelectCategory }: OccasionsSectionProps) {
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <section
      id="acara"
      aria-labelledby="occasions-heading"
      className="scroll-mt-24 border-t border-forest/8 bg-white py-10 sm:py-16"
    >
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md px-5 text-center sm:max-w-2xl">
          <h2
            id="occasions-heading"
            className="font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
          >
            Pas Untuk Setiap Momen Keluarga
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Mau kumpul santai di rumah, bawa buah tangan ke saudara, atau
            siapkan hantaran? Pilih sesuai kebutuhan keluarga Anda.
          </p>
        </div>

        {/* Mobile: Horizontal Scroll Carousel (~1.5 cards + Orange Progress Bar like Milk Bar!)
            Desktop (sm+): Clean 3-Column Grid */}
        <div
          ref={scrollRef}
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-1 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-7"
        >
          {OCCASIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.targetCategory)}
              className="group flex w-[62vw] max-w-[232px] shrink-0 snap-start cursor-pointer flex-col rounded-2xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange focus-visible:ring-offset-4 sm:w-auto sm:max-w-none"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-cream shadow-xs">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 62vw, 31vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <h3 className="mt-3.5 font-display text-base font-black tracking-tight text-forest uppercase transition-colors group-hover:text-bakery-orange sm:mt-4 sm:text-xl">
                {item.title}
              </h3>

              <p className="mx-auto mt-1 hidden max-w-xs text-xs leading-relaxed text-[var(--text-secondary)] sm:block sm:text-sm">
                {item.subtitle}
              </p>

              <span className="mt-1.5 inline-flex items-center justify-center gap-1 font-display text-[11px] font-extrabold tracking-widest text-bakery-orange uppercase sm:mt-3 sm:text-xs">
                <span>Lihat Pilihan</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>

        {/* Orange Scrollbar Track on Mobile Only */}
        <div className="px-3 sm:hidden">
          <CarouselTrackBar
            scrollRef={scrollRef}
            tone="orange"
            ariaLabelPrefix="Geser momen keluarga"
          />
        </div>
      </div>
    </section>
  );
}
