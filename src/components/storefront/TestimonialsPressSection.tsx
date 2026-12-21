import { ExternalLink, Star } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";

interface ReviewCardItem {
  id: string;
  source: string;
  badge: string;
  quoteStart: string;
  quoteHighlight: string;
  quoteEnd: string;
  footnote: string;
  linkUrl?: string;
  linkLabel?: string;
}

export function TestimonialsPressSection() {
  const mediaItem = BAKERY_INFO.mediaCoverage[0];

  const cards: ReviewCardItem[] = [
    {
      id: "google-maps",
      source: "Google Maps",
      badge: "4.9★ · 803+ Ulasan",
      quoteStart: "“Bika Ambon-nya lembut, bersarang rapi, dan ",
      quoteHighlight:
        "anak-anak sampai orang tua di rumah suka semua karena tidak enek dan selalu baru matang.",
      quoteEnd: "”",
      footnote: "Pelanggan Keluarga · Cipondoh, Tangerang",
      linkUrl: BAKERY_INFO.address.googleMapsUrl,
      linkLabel: "Lihat di Google Maps",
    },
    {
      id: "tokopedia-gofood",
      source: "Tokopedia & GoFood",
      badge: "5.0★ · 5.161+ Terjual",
      quoteStart: "“Packing rapi banget buat kirim ke rumah saudara, ",
      quoteHighlight:
        "Bolu Marmer dan Brownies Almond-nya terasa mentega asli tanpa pengawet.",
      quoteEnd: " Jadi langganan buat arisan keluarga.”",
      footnote: "5.0★ Tokopedia & 700+ Rating Rasa Enak GoFood",
      linkUrl: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
      linkLabel: "Lihat Ulasan Online",
    },
    {
      id: "tangerang-tv",
      source: mediaItem.publisher,
      badge: `Liputan · ${mediaItem.year}`,
      quoteStart: "“",
      quoteHighlight:
        "UMKM kue rumahan favorit warga Cipondoh sejak 2015",
      quoteEnd:
        " yang dikenal dengan Bika Ambon Medan bersarang lembut dan aneka bolu halal tanpa pengawet.”",
      footnote: mediaItem.title,
      linkUrl: mediaItem.referenceUrl,
      linkLabel: "Baca Liputan",
    },
  ];

  return (
    <section
      id="ulasan"
      aria-labelledby="word-on-street-heading"
      className="scroll-mt-20 w-full bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Milk Bar "WORD ON THE STREET" — Centered on mobile, split on desktop */}
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-display text-[11px] font-black tracking-widest text-bakery-orange uppercase shadow-2xs">
              <Star
                className="h-3.5 w-3.5 fill-bakery-orange text-bakery-orange"
                aria-hidden="true"
              />
              <span>Cerita Pelanggan Kami</span>
            </span>
            <h2
              id="word-on-street-heading"
              className="mt-3 font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
            >
              Kata Keluarga &amp; Liputan
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Kebahagiaan terbesar kami adalah melihat kue rumahan Jenju selalu
            hadir menemani momen hangat keluarga di Tangerang &amp; sekitarnya.
          </p>
        </div>

        {/* Mobile: Exact Milk Bar Staggered LEFT / RIGHT / LEFT Bordered Quote Cards!
            Desktop (md+): Clean 3-column grid */}
        <div className="mt-8 flex flex-col gap-5 md:grid md:grid-cols-3 md:gap-6">
          {cards.map((card, index) => (
            <article
              key={card.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border-[1.5px] border-forest bg-white p-5 shadow-xs sm:p-6 md:w-full",
                index === 1
                  ? "ml-auto w-[88%] md:ml-0 md:translate-y-2"
                  : "mr-auto w-[88%] md:mr-0"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-xs font-black tracking-widest text-forest uppercase">
                    {card.source}
                  </span>
                  <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-bold text-leaf">
                    {card.badge}
                  </span>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-forest/90 sm:text-[15px]">
                  {card.quoteStart}
                  <strong className="font-extrabold text-forest">
                    {card.quoteHighlight}
                  </strong>
                  {card.quoteEnd}
                </p>
              </div>

              <div className="mt-4 border-t border-forest/10 pt-3">
                <p className="text-xs text-[var(--text-secondary)]">
                  {card.footnote}
                </p>
                {card.linkUrl && card.linkLabel ? (
                  <a
                    href={card.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 font-display text-xs font-extrabold tracking-wide text-bakery-orange uppercase hover:underline"
                  >
                    <span>{card.linkLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
