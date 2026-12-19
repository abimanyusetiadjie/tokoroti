"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  align: "text-left" | "text-right";
  photos: [
    { src: string; alt: string; caption: string },
    { src: string; alt: string; caption: string },
  ];
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "fresh-daily",
    eyebrow: "Fresh Baked Sejak 2015",
    headline: "Bika Ambon & Bolu Segar Setiap Hari",
    description:
      "Dipanggang baru setiap pagi di Taman Poris Gaga — 100% Halal tanpa pengawet. Pesan langsung lewat website lebih hangat dan hemat Rp6.000–Rp14.000/kotak.",
    ctaLabel: "Lihat Menu & Pesan",
    ctaHref: "#katalog",
    secondaryLabel: "Menu Terlaris",
    secondaryHref: "#terlaris",
    align: "text-left",
    photos: [
      {
        src: "/images/editorial/hero-slide-1-a.webp",
        alt: "Bika Ambon Medan Jenju Bakery dengan kemasan kotak hijau tua dan pita oranye",
        caption: "Bika Ambon Medan · Mulai Rp44.000",
      },
      {
        src: "/images/editorial/hero-slide-1-b.webp",
        alt: "Keluarga menikmati potongan Bolu Marmer dan bolu hangat bersama teh",
        caption: "Suguhan Keluarga & Arisan",
      },
    ],
  },
  {
    id: "hampers-acara",
    eyebrow: "Hampers & Pesanan Partai",
    headline: "Kirim Hampers & Kue Untuk Setiap Acara",
    description:
      "Paket hampers hari raya, arisan, hantaran keluarga, hingga acara kantor. Bisa tambah kartu ucapan personal (+Rp3.000) dengan kurir instan setiap hari.",
    ctaLabel: "Lihat Paket Hampers",
    ctaHref: "#hampers",
    secondaryLabel: "Pilih Untuk Acara",
    secondaryHref: "#acara",
    align: "text-right",
    photos: [
      {
        src: "/images/editorial/hero-slide-2-a.webp",
        alt: "Kotak hampers premium Jenju Bakery dengan pita rapi untuk hantaran",
        caption: "Paket Hampers Siap Kirim",
      },
      {
        src: "/images/editorial/hero-slide-2-b.webp",
        alt: "Kue kering Nastar klasik Wijsman berwarna keemasan",
        caption: "Nastar & Kue Kering Wijsman",
      },
    ],
  },
  {
    id: "bolu-brownies",
    eyebrow: "4.9★ Google Maps · 803 Ulasan",
    headline: "Bolu Marmer & Brownies Mentega Asli",
    description:
      "Dari Bolu Marmer klasik, Bolu Karamel Sarang Semut, hingga Brownies Almond panggang. Lebih dari 5.161 kue terjual dengan rating 5.0★ di Tokopedia & GoFood.",
    ctaLabel: "Jelajahi 28 Menu",
    ctaHref: "#katalog",
    secondaryLabel: "Cara Pesan",
    secondaryHref: "#cara-pesan",
    align: "text-left",
    photos: [
      {
        src: "/images/editorial/hero-slide-3-a.webp",
        alt: "Bolu Marmer panggang potongan rapi dari Jenju Bakery",
        caption: "Bolu Marmer · Rp60.000",
      },
      {
        src: "/images/editorial/hero-slide-3-b.webp",
        alt: "Brownies Panggang Cokelat taburan kacang almond panggang",
        caption: "Brownies Almond · Rp46.000",
      },
    ],
  },
] as const;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  React.useEffect(() => {
    if (isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  return (
    <section
      aria-label="Sorotan Utama Jenju Bakery"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-white py-6 sm:py-9 lg:py-11"
    >
      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14">
        {/* Milk Bar-style Left / Right Orange Chevron Controls (Desktop) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Slide sebelumnya"
          className="absolute top-1/2 left-1.5 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-bakery-orange shadow-sm ring-1 ring-forest/10 transition-colors hover:bg-bakery-orange hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange md:inline-flex lg:left-3"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Slide berikutnya"
          className="absolute top-1/2 right-1.5 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-bakery-orange shadow-sm ring-1 ring-forest/10 transition-colors hover:bg-bakery-orange hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange md:inline-flex lg:right-3"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* 3-Column Milk Bar Asymmetric Split: 1 Copy Column + 2 Large Vertical Rounded Photos */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Copy Column (4 cols on desktop) */}
          <div
            className={cn(
              "flex flex-col items-start text-left lg:col-span-4 lg:items-center lg:px-3 lg:text-center",
              activeSlide.align === "text-right" && "lg:order-2"
            )}
          >
            <span className="inline-flex items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase">
              {activeSlide.eyebrow}
            </span>

            <h1 className="mt-4 font-display text-3xl leading-[1.05] font-black tracking-tight text-forest uppercase sm:text-4xl lg:text-[42px]">
              {activeSlide.headline}
            </h1>

            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {activeSlide.description}
            </p>

            <div className="mt-6 flex w-full flex-wrap items-center gap-3 lg:justify-center">
              <Button
                asChild
                variant="default"
                size="lg"
                className="flex-1 font-display text-xs font-extrabold tracking-widest uppercase sm:flex-none sm:text-sm"
              >
                <a href={activeSlide.ctaHref}>{activeSlide.ctaLabel}</a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="flex-1 font-display text-xs font-extrabold tracking-widest uppercase sm:flex-none sm:text-sm"
              >
                <a href={activeSlide.secondaryHref}>
                  {activeSlide.secondaryLabel}
                </a>
              </Button>
            </div>
          </div>

          {/* 2 Tall Rounded Editorial Photos (8 cols on desktop = 2 × 4 cols) */}
          <div
            className={cn(
              "grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-8",
              activeSlide.align === "text-right" && "lg:order-1"
            )}
          >
            {activeSlide.photos.map((photo, idx) => (
              <div
                key={`${activeSlide.id}-${idx}`}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream shadow-xs"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 768px) 48vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/80 via-forest/25 to-transparent p-3 pt-10 sm:p-4">
                  <span className="inline-block rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-forest shadow-xs sm:text-xs">
                    {photo.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicator Dots + Mobile Prev/Next */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Slide sebelumnya"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-forest/15 text-bakery-orange md:hidden"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Pilih sorotan utama"
            className="flex items-center gap-2"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Tampilkan sorotan ${index + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "h-2.5 cursor-pointer rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange",
                    isActive
                      ? "w-8 bg-bakery-orange"
                      : "w-2.5 bg-forest/20 hover:bg-forest/40"
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Slide berikutnya"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-forest/15 text-bakery-orange md:hidden"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
