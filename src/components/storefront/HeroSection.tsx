"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { useJenjuStore } from "@/store/useJenjuStore";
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
    id: "fresh-family",
    eyebrow: "Dapur Rumahan Sejak 2015 · Poris Gaga",
    headline: "Kue Rumahan Hangat Untuk Seisi Keluarga",
    description:
      "Bika Ambon Medan dan aneka bolu lembut dipanggang baru setiap pagi — 100% Halal, tanpa pengawet, aman untuk anak-anak hingga orang tua. Bisa ambil hangat di toko atau kirim instan setiap hari.",
    ctaLabel: "Lihat Menu Hari Ini",
    ctaHref: "#katalog",
    secondaryLabel: "Favorit Keluarga",
    secondaryHref: "#terlaris",
    align: "text-left",
    photos: [
      {
        src: "/images/products/bika-sedang.webp",
        alt: "Bika Ambon Medan ukuran sedang asli Jenju Bakery dengan sarang lebah rapi",
        caption: "Bika Ambon Sedang · Rp80.000",
      },
      {
        src: "/images/products/bika-besar.webp",
        alt: "Bika Ambon Medan ukuran besar lengkap dengan kotak oranye asli Jenju Bakery",
        caption: "Bika Ambon Besar · Rp136.000",
      },
    ],
  },
  {
    id: "hampers-keluarga",
    eyebrow: "Hantaran & Momen Kebersamaan",
    headline: "Manisnya Berbagi Untuk Orang Tersayang",
    description:
      "Dari buah tangan ke rumah orang tua, sajian arisan dan pengajian, sampai hampers hari raya. Bisa tambah Kartu Ucapan (+Rp3.000) dan kirim kurir instan setiap hari.",
    ctaLabel: "Lihat Paket Hampers",
    ctaHref: "#katalog",
    secondaryLabel: "Pilih Sesuai Momen",
    secondaryHref: "#acara",
    align: "text-right",
    photos: [
      {
        src: "/images/products/hampers-natal.webp",
        alt: "Hampers Natal Premium asli Jenju Bakery dengan kotak hijau eksklusif dan pilihan kartu ucapan",
        caption: "Hampers Natal Premium · Rp104.000",
      },
      {
        src: "/images/products/kue-nastar.webp",
        alt: "Kue kering Nastar asli Jenju Bakery berwarna keemasan untuk suguhan rumah",
        caption: "Kue Kering Nastar · Rp127.000",
      },
    ],
  },
  {
    id: "bolu-klasik",
    eyebrow: "4.9★ Google Maps · 803+ Keluarga Puas",
    headline: "Resep Bolu Klasik Yang Bikin Kangen Rumah",
    description:
      "Bolu Marmer wangi mentega, Bolu Karamel lembut, sampai Brownies Almond kesukaan anak-anak. Tanpa bahan pengawet, dibuat segar tiap pagi dari dapur keluarga kami.",
    ctaLabel: "Pilih Kue Favorit",
    ctaHref: "#katalog",
    secondaryLabel: "Kata Keluarga",
    secondaryHref: "#ulasan",
    align: "text-left",
    photos: [
      {
        src: "/images/products/bolu-marmer.webp",
        alt: "Bolu Marmer 20 cm asli Jenju Bakery dengan motif coklat lembut",
        caption: "Bolu Marmer · Rp89.000",
      },
      {
        src: "/images/products/brownies-almond.webp",
        alt: "Brownies Almond panggang coklat asli Jenju Bakery dengan taburan kacang almond",
        caption: "Brownies Almond · Rp83.000",
      },
    ],
  },
] as const;

export function HeroSection() {
  const setSelectedCategory = useJenjuStore(
    (state) => state.setSelectedCategory
  );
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
      className="relative w-full bg-white pt-2 pb-8 sm:py-8 lg:py-10"
    >
      <div className="relative mx-auto max-w-[1380px] px-2.5 sm:px-8 lg:px-14">
        {/* Desktop Side Chevron Controls — subtle & translucent so photography stays unobstructed */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Slide sebelumnya"
          className="absolute top-1/2 left-2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/25 text-forest/55 ring-1 ring-forest/10 backdrop-blur-[2px] transition-all hover:bg-white/85 hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:inline-flex"
        >
          <ChevronLeft className="h-5 w-5 stroke-[2]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Slide berikutnya"
          className="absolute top-1/2 right-2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/25 text-forest/55 ring-1 ring-forest/10 backdrop-blur-[2px] transition-all hover:bg-white/85 hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:inline-flex"
        >
          <ChevronRight className="h-5 w-5 stroke-[2]" aria-hidden="true" />
        </button>

        {/* Mobile: 2 Tall Photos FIRST -> Centered Headline, Subtitle, Single CTA & Circular Dots Below (Exact Milk Bar Mobile Pattern!)
            Desktop (lg+): 3-Column Asymmetric Split (4 cols copy + 8 cols 2 vertical photos) */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-7">
          {/* 2 Tall Rounded Editorial Photos (FIRST on mobile, ordered left/right on desktop) */}
          <div
            className={cn(
              "relative order-1 lg:col-span-8",
              activeSlide.align === "text-right" ? "lg:order-1" : "lg:order-2"
            )}
          >
            {/* Ultra-transparent minimal edge chevrons on mobile so cakes remain completely clear */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Slide sebelumnya"
              className="absolute top-1/2 left-1.5 z-20 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/15 text-white/75 backdrop-blur-[1px] transition-all hover:bg-black/35 hover:text-white active:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:hidden"
            >
              <ChevronLeft
                className="h-5 w-5 stroke-[2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Slide berikutnya"
              className="absolute top-1/2 right-1.5 z-20 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/15 text-white/75 backdrop-blur-[1px] transition-all hover:bg-black/35 hover:text-white active:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:hidden"
            >
              <ChevronRight
                className="h-5 w-5 stroke-[2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                aria-hidden="true"
              />
            </button>

            <div className="grid grid-cols-2 gap-2 sm:gap-5">
              {activeSlide.photos.map((photo, idx) => (
                <div
                  key={`${activeSlide.id}-${idx}`}
                  className="group relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-cream shadow-xs sm:aspect-[4/4.5] sm:rounded-2xl"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={activeIndex === 0}
                    fetchPriority={activeIndex === 0 ? "high" : "auto"}
                    quality={80}
                    sizes="(max-width: 768px) 48vw, (max-width: 1280px) 31vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Clean full-bleed photos on mobile (like Milk Bar); subtle caption chip on sm+ */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-forest/80 via-forest/25 to-transparent p-3 pt-10 sm:block sm:p-4">
                    <span className="inline-block rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-forest shadow-xs">
                      {photo.caption}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copy Column (SECOND on mobile, 100% centered like Milk Bar mobile!) */}
          <div
            className={cn(
              "order-2 flex flex-col items-center px-3 text-center lg:col-span-4 lg:px-2",
              activeSlide.align === "text-right" ? "lg:order-2" : "lg:order-1"
            )}
          >
            <span className="hidden items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase sm:inline-flex">
              {activeSlide.eyebrow}
            </span>

            <h1 className="font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:mt-3.5 sm:text-4xl lg:text-[40px]">
              {activeSlide.headline}
            </h1>

            <p className="mt-3 max-w-[330px] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:max-w-md sm:text-[15px]">
              {activeSlide.description}
            </p>

            {/* Milk Bar Mobile: 1 Compact Centered Solid Button; Desktop adds secondary */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Button
                asChild
                variant="default"
                size="lg"
                className="min-w-[196px] font-display text-xs font-black tracking-widest uppercase sm:min-w-0 sm:text-sm"
              >
                <a
                  href={activeSlide.ctaHref}
                  onClick={() => {
                    if (activeSlide.id === "hampers-keluarga") {
                      setSelectedCategory("hampers-kue-kering");
                    }
                  }}
                >
                  {activeSlide.ctaLabel}
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="hidden font-display text-xs font-extrabold tracking-widest uppercase sm:inline-flex sm:text-sm"
              >
                <a href={activeSlide.secondaryHref}>
                  {activeSlide.secondaryLabel}
                </a>
              </Button>
            </div>

            {/* Milk Bar Mobile Circular Pagination Dots directly beneath CTA */}
            <div
              role="tablist"
              aria-label="Pilih sorotan utama"
              className="mt-5 flex items-center justify-center gap-2.5 lg:hidden"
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
                      "h-3 w-3 cursor-pointer rounded-full border-[1.5px] border-bakery-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange",
                      isActive ? "bg-bakery-orange" : "bg-white"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Pagination Dots */}
        <div
          role="tablist"
          aria-label="Pilih sorotan utama desktop"
          className="mt-6 hidden items-center justify-center gap-2.5 lg:flex"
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
      </div>
    </section>
  );
}
