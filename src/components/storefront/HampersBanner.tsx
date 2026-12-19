"use client";

import { ArrowRight, Gift, MessageCircle, Percent, Users } from "lucide-react";

import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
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
      className="scroll-mt-24 py-8 sm:scroll-mt-28 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#E3CCB7] bg-gradient-to-br from-[#F5E9DF] via-[#FAF3EA] to-[#F1DFCC] p-5 shadow-xs sm:p-8 lg:p-10">
          {/* Decorative warm accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#A85A2A]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/50 blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy */}
            <div className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="bestseller" className="gap-1.5 px-3 py-1">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hampers &amp; Pesanan Partai</span>
                </Badge>
                <Badge variant="aman" className="gap-1 px-2.5 py-1">
                  <Percent className="h-3 w-3" aria-hidden="true" />
                  <span>Tanpa Potongan Admin Marketplace</span>
                </Badge>
              </div>

              <h2
                id="hampers-heading"
                className="font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Hampers Natal, Hantaran Musiman &amp; Pesanan Partai / Arisan
              </h2>

              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Butuh bingkisan berkesan untuk keluarga, klien kantor, arisan,
                atau snack box acara? Pesan langsung ke dapur Jenju Bakery untuk
                mendapatkan{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  harga langsung terbaik tanpa markup marketplace
                </span>
                , kemasan pita elegan, serta opsi kartu ucapan personal.
              </p>

              {/* Quick Benefit Chips */}
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-[var(--text-primary)]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3CCB7] bg-white/80 px-3 py-1">
                  <Gift
                    className="h-3.5 w-3.5 text-[var(--accent-caramel)]"
                    aria-hidden="true"
                  />
                  <span>Box Pita &amp; Kartu Ucapan (+Rp3.000)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3CCB7] bg-white/80 px-3 py-1">
                  <Users
                    className="h-3.5 w-3.5 text-[var(--accent-caramel)]"
                    aria-hidden="true"
                  />
                  <span>Siap Bantu Arisan, Kantor &amp; Snack Box</span>
                </span>
              </div>
            </div>

            {/* Right CTA Column */}
            <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col">
              <Button
                variant="default"
                size="lg"
                onClick={onSelectHampersCategory}
                className="w-full justify-center"
              >
                <span>Lihat Paket Hampers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                asChild
                variant="whatsapp"
                size="lg"
                className="w-full justify-center"
              >
                <a
                  href={bulkInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Konsultasi Pesanan Partai</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
