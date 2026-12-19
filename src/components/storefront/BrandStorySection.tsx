import { ExternalLink, Tv } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";

export function BrandStorySection() {
  const featuredMedia = BAKERY_INFO.mediaCoverage[0];

  return (
    <section
      id="tentang-kami"
      aria-labelledby="brand-story-heading"
      className="scroll-mt-24 bg-stone-50 py-12 sm:scroll-mt-28 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
              <div className="aspect-[4/3] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial/story-atelier.webp"
                  alt="Dapur kue Jenju Bakery Taman Poris Gaga Tangerang"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="border-t border-stone-200 px-4 py-2.5 text-xs font-medium text-stone-500">
                Dapur Jenju Bakery · Taman Poris Gaga, Cipondoh (Sejak{" "}
                {BAKERY_INFO.foundedYear})
              </p>
            </div>
          </div>

          {/* Right Copy + Media Card */}
          <div className="lg:col-span-7">
            <h2
              id="brand-story-heading"
              className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
            >
              Tentang {BAKERY_INFO.brandName}
            </h2>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              <p>
                Berdiri sejak tahun {BAKERY_INFO.foundedYear} di Taman Poris
                Gaga, Cipondoh, Kota Tangerang dengan nama awal{" "}
                <strong className="font-semibold text-stone-900">
                  {BAKERY_INFO.formerName}
                </strong>
                , kami menjaga kualitas rasa Bika Ambon Medan dan aneka bolu
                rumahan hingga kini dikenal sebagai{" "}
                <strong className="font-semibold text-stone-900">
                  {BAKERY_INFO.brandName}
                </strong>
                .
              </p>
              <p>
                Seluruh kue dipanggang segar setiap pagi mulai pukul 06.30 WIB
                menggunakan bahan pilihan yang{" "}
                <strong className="font-semibold text-stone-900">
                  100% Halal dan tanpa bahan pengawet
                </strong>
                , sehingga aman dinikmati seluruh keluarga.
              </p>
            </div>

            {featuredMedia ? (
              <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                  <Tv className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Liputan Media · {featuredMedia.publisher} (
                    {featuredMedia.year})
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-stone-900 sm:text-base">
                  {featuredMedia.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                  {featuredMedia.summary}
                </p>
                <a
                  href={featuredMedia.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-900 hover:underline sm:text-sm"
                >
                  <span>Lihat Referensi Berita Pemkot Tangerang</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
