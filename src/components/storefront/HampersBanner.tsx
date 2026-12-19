"use client";

import { ArrowRight, Check, Gift, MessageCircle } from "lucide-react";

import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export interface HampersBannerProps {
  onSelectHampersCategory: () => void;
}

export function HampersBanner({
  onSelectHampersCategory,
}: HampersBannerProps) {
  const bulkInquiryUrl = buildBulkOrderInquiryUrl(
    "Hampers Natal / Pesanan Acara & Snack Box"
  );

  return (
    <section
      id="hampers"
      aria-labelledby="hampers-heading"
      className="scroll-mt-24 bg-stone-50 py-10 sm:scroll-mt-28 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-amber-200 bg-amber-50/70 shadow-xs">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Copy */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
                <Gift className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
                <span>Hampers &amp; Pesanan Acara</span>
              </div>

              <h2
                id="hampers-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
              >
                Hampers Natal, Arisan, Kantor &amp; Snack Box
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base">
                Pesan langsung ke toko untuk mendapatkan harga lebih hemat tanpa
                potongan biaya admin marketplace. Cocok untuk bingkisan keluarga,
                klien kantor, arisan, maupun acara keluarga.
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-2 text-xs font-medium text-stone-700 sm:grid-cols-2 sm:text-sm">
                <li className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Kemasan box rapi berpita &amp; hang tag</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Opsi Kartu Ucapan (+Rp3.000)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Bisa kirim ke beberapa alamat sekaligus</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Harga khusus pesanan jumlah banyak</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  variant="default"
                  size="lg"
                  onClick={onSelectHampersCategory}
                  className="w-full sm:w-auto"
                >
                  <span>Lihat Paket Hampers</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  asChild
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a
                    href={bulkInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Tanya via WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Right Photo */}
            <div className="aspect-[4/3] w-full overflow-hidden bg-stone-200 lg:col-span-5 lg:aspect-auto lg:h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/hampers-lookbook.webp"
                alt="Paket Hampers Natal dan kue kering Jenju Bakery"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
