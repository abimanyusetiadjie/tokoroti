import { ArrowDown, ArrowRight } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { formatIDR } from "@/lib/formatters";
import { Button } from "@/components/ui/button";

export interface HeroSectionProps {
  hasHeroImage?: boolean;
}

export function HeroSection({ hasHeroImage = true }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[78dvh] items-end overflow-hidden bg-[#191410] sm:min-h-[82dvh] sm:items-center"
    >
      {/* Full-Bleed Editorial Hero Photograph */}
      {hasHeroImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/images/editorial/hero-bika-ambon.webp"
          alt="Bika Ambon Medan bersarang emas dipanggang segar dari dapur Jenju Bakery"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
      ) : null}

      {/* Architectural Dark Espresso Scrim for Razor-Sharp Editorial Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#140F0C]/95 via-[#140F0C]/55 to-[#140F0C]/20 sm:bg-gradient-to-r sm:from-[#140F0C]/92 sm:via-[#140F0C]/58 sm:to-[#140F0C]/10"
      />

      {/* Editorial Copy Stage */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-12 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Champagne Gold Micro-Eyebrow */}
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#B8935E] sm:w-10"
            />
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[#DFC498] uppercase sm:text-[11px]">
              Maison de Pâtisserie · Taman Poris Gaga · Sejak{" "}
              {BAKERY_INFO.foundedYear}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-[2.65rem] font-normal leading-[1.04] tracking-[-0.015em] text-[#FAF6EF] sm:text-6xl lg:text-[4.35rem]"
          >
            Fresh Baked Setiap Hari,{" "}
            <em className="italic text-[#E8CFA6]">
              Halal &amp; Tanpa Pengawet
            </em>
          </h1>

          <p className="mt-5 max-w-lg text-sm font-normal leading-relaxed text-[#E3DACD] sm:mt-6 sm:text-base sm:leading-[1.75]">
            Bika Ambon Medan bersarang lembut dan aneka bolu rumahan klasik dari
            dapur keluarga kami di Cipondoh. Pesan langsung melalui website
            lebih hangat —{" "}
            <span className="font-medium text-[#FAF6EF]">
              hemat Rp6.000–Rp14.000 per kotak
            </span>{" "}
            dibanding marketplace.
          </p>

          {/* Refined Tailored CTAs */}
          <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-7">
            <Button
              asChild
              variant="ivory"
              size="lg"
              className="w-full text-xs font-semibold tracking-[0.18em] uppercase sm:w-auto sm:px-8"
            >
              <a href="#katalog">
                <span>Lihat Menu &amp; Pesan</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>

            <a
              href="#hampers"
              className="group inline-flex min-h-11 items-center justify-center gap-2 text-xs font-medium tracking-[0.18em] text-[#E8CFA6] uppercase transition-colors hover:text-white sm:justify-start"
            >
              <span className="border-b border-[#B8935E]/60 pb-0.5 transition-colors group-hover:border-white">
                Koleksi Hampers &amp; Partai
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Quiet Editorial Caption at Bottom Right (Desktop) */}
        <div className="mt-10 hidden items-center justify-end lg:flex">
          <div className="border-l-2 border-[#B8935E] bg-[#140F0C]/65 px-4 py-2.5 text-right backdrop-blur-xs">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E8CFA6] uppercase">
              Signature Best Seller
            </p>
            <p className="mt-0.5 font-display text-lg text-[#FAF6EF]">
              Bika Ambon Medan 17×17 cm —{" "}
              <span className="price-idr tabular-nums font-medium">
                {formatIDR(72000)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
