import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";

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
      className="bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
            <MapPin className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
            <span>Taman Poris Gaga, Tangerang · Sejak {BAKERY_INFO.foundedYear}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
          >
            Bika Ambon Medan &amp; Aneka Bolu Segar Setiap Hari
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
            Dipanggang baru setiap pagi — 100% Halal dan tanpa bahan pengawet.
            Pesan langsung lewat website lebih hangat dan{" "}
            <span className="font-semibold text-emerald-700">
              hemat Rp6.000–Rp14.000 per kotak
            </span>{" "}
            dibanding marketplace.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild variant="default" size="lg" className="w-full sm:w-auto">
              <a href="#katalog">
                <span>Lihat Menu &amp; Pesan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <a href="#hampers">Hampers &amp; Pesanan Acara</a>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-200 pt-5 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-4 w-4 text-emerald-700"
                aria-hidden="true"
              />
              <span>100% Halal &amp; Tanpa Pengawet</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-800" aria-hidden="true" />
              <span>Buka tiap hari mulai 06.30 WIB</span>
            </span>
          </div>
        </div>

        {/* Right Product Showcase Photo */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm">
            <div className="aspect-[4/3] w-full overflow-hidden">
              {hasHeroImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src="/images/editorial/hero-bika-ambon.webp"
                  alt="Bika Ambon Medan segar dari dapur Jenju Bakery Taman Poris Gaga"
                  className="h-full w-full object-cover object-right sm:object-center"
                />
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-white px-4 py-3">
              <div>
                <p className="text-sm font-bold text-stone-900">
                  Bika Ambon Medan Sedang (17×17 cm)
                </p>
                <p className="text-xs text-stone-500">
                  Produk paling laris · Original &amp; Pandan
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-baseline justify-end gap-1.5">
                  <span className="price-idr tabular-nums text-base font-bold text-stone-900">
                    {formatIDR(72000)}
                  </span>
                  <span className="price-idr tabular-nums text-xs text-stone-400 line-through">
                    {formatIDR(80000)}
                  </span>
                </div>
                <p className="price-idr tabular-nums text-xs font-semibold text-emerald-700">
                  Hemat {formatIDR(8000)} beli langsung
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
