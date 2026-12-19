"use client";

import Image from "next/image";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export interface HampersBannerProps {
  onSelectHampersCategory: () => void;
}

const HAMPERS_BENEFITS = [
  "Harga langsung dari dapur lebih hemat Rp5.000–Rp21.000/kotak tanpa biaya aplikasi",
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
      className="scroll-mt-24 border-t border-forest/10 bg-white py-10 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left: Large Rounded Split Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-cream shadow-sm sm:aspect-[5/4] lg:aspect-square">
              <Image
                src="/images/products/hampers-natal.webp"
                alt="Hampers Natal Premium asli Jenju Bakery lengkap dengan kotak hijau eksklusif dan pilihan kartu ucapan"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute top-3.5 left-3.5">
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 font-display text-[11px] font-black tracking-wider text-bakery-orange uppercase shadow-sm sm:px-3.5 sm:py-1.5 sm:text-xs">
                  Siap Kirim Harian &amp; Pre-Order
                </span>
              </div>
            </div>
          </div>

          {/* Right: Warm Family-Friendly Hampers Copy (Centered Heading on Mobile) */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase">
              Hantaran &amp; Acara Keluarga
            </span>

            <h2
              id="hampers-heading"
              className="mt-3.5 font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
            >
              Kirim Hantaran &amp; Snack Acara Keluarga Lebih Praktis
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:mx-0">
              Sedang menyiapkan arisan rumah, pengajian, ulang tahun anak,
              syukuran, atau hantaran hari raya untuk orang tua &amp; kerabat?
              Kami siapkan kue yang baru matang di hari pengiriman dengan
              kemasan kotak yang rapi.
            </p>

            <ul className="mx-auto mt-5 max-w-lg space-y-2.5 text-left lg:mx-0">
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

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                variant="default"
                size="lg"
                onClick={onSelectHampersCategory}
                className="font-display text-xs font-black tracking-widest uppercase sm:text-sm"
              >
                <span>Lihat Paket Hampers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                asChild
                variant="orange"
                size="lg"
                className="font-display text-xs font-black tracking-widest uppercase sm:text-sm"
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
