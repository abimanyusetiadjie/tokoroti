"use client";

import Image from "next/image";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export interface HampersBannerProps {
  onSelectHampersCategory: () => void;
}

const HAMPERS_BENEFITS = [
  "Harga langsung dari dapur lebih hemat Rp6.000–Rp14.000/kotak tanpa biaya aplikasi",
  "Bisa tambah Kartu Ucapan personal (+Rp3.000) berisi doa & pesan hangat dari keluarga Anda",
  "Melayani satuan maupun jumlah banyak untuk arisan, pengajian, syukuran & hantaran kantor",
] as const;

export function HampersBanner({ onSelectHampersCategory }: HampersBannerProps) {
  const bulkInquiryUrl = buildBulkOrderInquiryUrl(
    "Hantaran Keluarga, Arisan & Pesanan Acara"
  );

  return (
    <section
      id="hampers"
      aria-labelledby="hampers-heading"
      className="scroll-mt-24 border-t border-forest/10 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Large Rounded Split Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream shadow-sm sm:aspect-[5/4] lg:aspect-[4/4.3]">
              <Image
                src="/images/editorial/hampers-lookbook.webp"
                alt="Paket hampers kue kering dan bolu rumahan Jenju Bakery bertali pita rapi"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute top-4 left-4">
                <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 font-display text-xs font-black tracking-wider text-bakery-orange uppercase shadow-sm">
                  Siap Kirim Harian &amp; Pre-Order
                </span>
              </div>
            </div>
          </div>

          {/* Right: Warm Family-Friendly Hampers Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase">
              Hantaran &amp; Acara Keluarga
            </span>

            <h2
              id="hampers-heading"
              className="mt-4 font-display text-3xl leading-[1.06] font-black tracking-tight text-forest uppercase sm:text-4xl"
            >
              Kirim Hantaran &amp; Snack Acara Keluarga Lebih Praktis
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Sedang menyiapkan arisan rumah, pengajian, ulang tahun anak,
              syukuran, atau hantaran hari raya untuk orang tua &amp; kerabat?
              Kami siapkan kue yang baru matang di hari pengiriman dengan
              kemasan kotak yang rapi.
            </p>

            <ul className="mt-5 space-y-2.5">
              {HAMPERS_BENEFITS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-forest"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage text-leaf">
                    <Check
                      className="h-3.5 w-3.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                variant="default"
                size="lg"
                onClick={onSelectHampersCategory}
                className="font-display text-xs font-extrabold tracking-widest uppercase sm:text-sm"
              >
                <span>Lihat Paket Hampers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                asChild
                variant="orange"
                size="lg"
                className="font-display text-xs font-extrabold tracking-widest uppercase sm:text-sm"
              >
                <a
                  href={bulkInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tanya Pesanan Acara</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
