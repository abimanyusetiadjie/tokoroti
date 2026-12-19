"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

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
      "Bolu Marmer, Bolu Tape & Bolu Karamel yang lembut di lidah anak-anak hingga orang tua",
    image: "/images/editorial/occasion-arisan.webp",
    alt: "Keluarga dan kerabat menikmati potongan Bolu Marmer hangat di meja makan",
    targetCategory: "aneka-bolu",
  },
  {
    id: "oleh-oleh",
    title: "Buah Tangan Saudara",
    subtitle:
      "Bika Ambon Medan hangat dengan kotak rapi, pas dibawa saat berkunjung & silaturahmi",
    image: "/images/editorial/occasion-oleholeh.webp",
    alt: "Kotak Bika Ambon Medan Jenju Bakery bertali pita oranye untuk buah tangan keluarga",
    targetCategory: "bika-ambon",
  },
  {
    id: "hampers",
    title: "Hampers & Hari Raya",
    subtitle:
      "Paket Nastar Wijsman & kue pilihan dengan opsi Kartu Ucapan personal (+Rp3.000)",
    image: "/images/editorial/occasion-hampers.webp",
    alt: "Paket hampers kue kering dan bolu rumahan Jenju Bakery untuk hari raya",
    targetCategory: "hampers-kue-kering",
  },
] as const;

export interface OccasionsSectionProps {
  onSelectCategory: (category: CategoryFilterValue) => void;
}

export function OccasionsSection({ onSelectCategory }: OccasionsSectionProps) {
  return (
    <section
      id="acara"
      aria-labelledby="occasions-heading"
      className="scroll-mt-24 border-t border-forest/8 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="occasions-heading"
            className="font-display text-3xl font-black tracking-tight text-forest uppercase sm:text-4xl"
          >
            Pas Untuk Setiap Momen Keluarga
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Mau kumpul santai di rumah, bawa buah tangan ke saudara, atau
            siapkan hantaran? Pilih sesuai kebutuhan keluarga Anda.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3 lg:gap-7">
          {OCCASIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.targetCategory)}
              className="group flex cursor-pointer flex-col rounded-2xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange focus-visible:ring-offset-4"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-cream shadow-xs">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 31vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <h3 className="mt-4 font-display text-lg font-black tracking-tight text-forest uppercase transition-colors group-hover:text-bakery-orange sm:text-xl">
                {item.title}
              </h3>

              <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {item.subtitle}
              </p>

              <span className="mt-3 inline-flex items-center justify-center gap-1 font-display text-xs font-extrabold tracking-widest text-bakery-orange uppercase">
                <span>Lihat Pilihan Kue</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
