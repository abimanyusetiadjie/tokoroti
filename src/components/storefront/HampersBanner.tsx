"use client";

import { ArrowRight, MessageCircle } from "lucide-react";

import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export interface HampersBannerProps {
  onSelectHampersCategory: () => void;
}

export function HampersBanner({
  onSelectHampersCategory,
}: HampersBannerProps) {
  const bulkInquiryUrl = buildBulkOrderInquiryUrl(
    "Hampers Natal / Pesanan Partai & Arisan"
  );

  return (
    <section
      id="hampers"
      aria-labelledby="hampers-heading"
      className="scroll-mt-24 bg-[#191410] text-[#FAF6EF] sm:scroll-mt-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
        {/* Left: Editorial Lookbook Photograph */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#241C16] sm:aspect-[16/10] lg:col-span-5 lg:aspect-[4/5]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/editorial/hampers-lookbook.webp"
            alt="Hampers Natal & Hantaran Premium Jenju Bakery berpita sampanye"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-[#B8935E]/35"
          />
        </div>

        {/* Right: Quiet Luxury Editorial Copy */}
        <div className="px-5 py-12 sm:px-10 sm:py-16 lg:col-span-7 lg:px-14 lg:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#B8935E]" />
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[#DFC498] uppercase sm:text-[11px]">
              Hampers &amp; Pesanan Partai · Tanpa Potongan Marketplace
            </p>
          </div>

          <h2
            id="hampers-heading"
            className="mt-4 font-display text-3xl font-normal leading-[1.08] tracking-tight text-[#FAF6EF] sm:text-5xl"
          >
            Bingkisan Hangat untuk{" "}
            <em className="italic text-[#E8CFA6]">Setiap Momen Berharga</em>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#D5CBC0] sm:text-base sm:leading-[1.75]">
            Dari Hampers Natal &amp; Hari Raya hingga pesanan arisan, bingkisan
            klien kantor, dan snack box acara — pesan langsung ke dapur Jenju
            Bakery untuk mendapatkan{" "}
            <span className="font-medium text-[#FAF6EF]">
              harga langsung terbaik tanpa markup biaya admin marketplace
            </span>
            .
          </p>

          {/* Architectural Hairline Specification Ledger */}
          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-white/15 py-5 text-xs sm:grid-cols-2 sm:gap-6">
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#DFC498] uppercase">
                Kemasan &amp; Personalisasi
              </dt>
              <dd className="mt-1 text-[#EAE2D6]">
                Box pita satin elegan &amp; opsi kartu ucapan personal (+Rp3.000)
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#DFC498] uppercase">
                Skala Pemesanan
              </dt>
              <dd className="mt-1 text-[#EAE2D6]">
                Siap kirim untuk arisan, korporat, hingga pengantaran banyak
                alamat
              </dd>
            </div>
          </dl>

          {/* Tailored Luxury Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button
              variant="ivory"
              size="lg"
              onClick={onSelectHampersCategory}
              className="w-full text-xs font-semibold tracking-[0.16em] uppercase sm:w-auto"
            >
              <span>Lihat Koleksi Hampers</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            <Button
              asChild
              variant="outlineLight"
              size="lg"
              className="w-full text-xs font-semibold tracking-[0.16em] uppercase sm:w-auto"
            >
              <a
                href={bulkInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Konsultasi Pesanan Partai</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
