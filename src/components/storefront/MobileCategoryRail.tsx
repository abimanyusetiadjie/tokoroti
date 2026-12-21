"use client";

import * as React from "react";
import Image from "next/image";

import { CarouselTrackBar } from "@/components/storefront/CarouselTrackBar";
import type { CategoryFilterValue } from "@/components/storefront/CategoryTabs";

interface CircleCategoryItem {
  id: string;
  labelLine1: string;
  labelLine2: string;
  image: string;
  alt: string;
  targetCategory?: CategoryFilterValue;
  targetAnchor?: string;
}

const CIRCLE_CATEGORIES: readonly CircleCategoryItem[] = [
  {
    id: "favorit",
    labelLine1: "FAVORIT",
    labelLine2: "KELUARGA",
    image: "/images/products/bika-sedang.webp",
    alt: "Bika Ambon Medan favorit keluarga Jenju Bakery",
    targetAnchor: "terlaris",
  },
  {
    id: "bika-ambon",
    labelLine1: "BIKA",
    labelLine2: "AMBON",
    image: "/images/products/bika-besar.webp",
    alt: "Bika Ambon Medan hangat bersarang lembut",
    targetCategory: "bika-ambon",
  },
  {
    id: "aneka-bolu",
    labelLine1: "ANEKA",
    labelLine2: "BOLU",
    image: "/images/products/bolu-marmer.webp",
    alt: "Bolu Marmer dan aneka bolu rumahan lembut",
    targetCategory: "aneka-bolu",
  },
  {
    id: "brownies-lapis",
    labelLine1: "BROWNIES",
    labelLine2: "& LAPIS",
    image: "/images/products/brownies-almond.webp",
    alt: "Brownies Almond dan Lapis Surabaya panggang",
    targetCategory: "brownies-lapis",
  },
  {
    id: "bolen-roti",
    labelLine1: "BOLEN",
    labelLine2: "& ROTI",
    image: "/images/products/bolen-pisang.webp",
    alt: "Bolen Pisang dan roti lembut hangat",
    targetCategory: "bolen-roti",
  },
  {
    id: "hampers",
    labelLine1: "HAMPERS",
    labelLine2: "& KERING",
    image: "/images/products/hampers-natal.webp",
    alt: "Paket hampers dan kue kering Nastar Wijsman",
    targetCategory: "hampers-kue-kering",
  },
] as const;

export interface MobileCategoryRailProps {
  onSelectCategory: (category: CategoryFilterValue) => void;
}

/**
 * Milk Bar-inspired mobile/tablet circular quick-category rail
 * displaying 3 circles + ~35% peek of the 4th on 375px viewports.
 */
export function MobileCategoryRail({
  onSelectCategory,
}: MobileCategoryRailProps) {
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  const handleClick = (item: CircleCategoryItem) => {
    if (item.targetCategory) {
      onSelectCategory(item.targetCategory);
      return;
    }
    if (item.targetAnchor) {
      document
        .getElementById(item.targetAnchor)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Pilihan kategori cepat"
      className="bg-white pt-4 pb-2 lg:hidden"
    >
      <div
        ref={scrollRef}
        className="no-scrollbar flex gap-4 overflow-x-auto px-4 pb-1"
      >
        {CIRCLE_CATEGORIES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleClick(item)}
            className="group flex w-[92px] shrink-0 cursor-pointer flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange rounded-xl"
          >
            <div className="relative h-[88px] w-[88px] overflow-hidden rounded-full bg-cream ring-2 ring-cream transition-all group-hover:ring-bakery-orange">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                loading={idx < 3 ? "eager" : "lazy"}
                quality={75}
                sizes="88px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <span className="mt-2 font-display text-[11px] leading-[1.2] font-black tracking-wide text-forest uppercase group-hover:text-bakery-orange">
              {item.labelLine1}
              <br />
              {item.labelLine2}
            </span>
          </button>
        ))}
      </div>

      <div className="px-3">
        <CarouselTrackBar
          scrollRef={scrollRef}
          tone="neutral"
          ariaLabelPrefix="Geser kategori kue"
          className="mt-2"
        />
      </div>
    </section>
  );
}
