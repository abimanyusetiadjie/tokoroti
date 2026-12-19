import { ExternalLink, Star } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";

interface ReviewCardItem {
  id: string;
  source: string;
  badge: string;
  quote: string;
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
      quote:
        "“Bika Ambon-nya lembut, bersarang cantik, dan wangi daun jeruknya pas. Setiap beli selalu masih hangat baru keluar oven — favorit sekeluarga di Poris.”",
      footnote: "Ulasan Pelanggan Terverifikasi · Cipondoh, Tangerang",
      linkUrl: BAKERY_INFO.address.googleMapsUrl,
      linkLabel: "Lihat di Google Maps",
    },
    {
      id: "tokopedia-gofood",
      source: "Tokopedia & GoFood",
      badge: "5.0★ · 5.161+ Terjual",
      quote:
        "“Packing aman banget buat kirim kurir instan, Bolu Marmer dan Brownies Almond-nya terasa mentega asli dan tidak terlalu manis. Langganan buat arisan kantor.”",
      footnote: "Rating 5.0★ di Tokopedia & 700+ Rating Rasa Enak di GoFood",
      linkUrl: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
      linkLabel: "Lihat Reputasi Online",
    },
    {
      id: "tangerang-tv",
      source: mediaItem.publisher,
      badge: `Liputan Media · ${mediaItem.year}`,
      quote: `“${mediaItem.summary}”`,
      footnote: mediaItem.title,
      linkUrl: mediaItem.referenceUrl,
      linkLabel: "Baca Referensi Liputan",
    },
  ];

  return (
    <section
      aria-labelledby="word-on-street-heading"
      className="w-full bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Milk Bar "WORD ON THE STREET" Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-display text-[11px] font-black tracking-widest text-bakery-orange uppercase shadow-2xs">
              <Star
                className="h-3.5 w-3.5 fill-bakery-orange text-bakery-orange"
                aria-hidden="true"
              />
              <span>Dipercaya Ribuan Pelanggan</span>
            </span>
            <h2
              id="word-on-street-heading"
              className="mt-3 font-display text-3xl font-black tracking-tight text-forest uppercase sm:text-4xl"
            >
              Kata Pelanggan &amp; Liputan
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Konsistensi rasa dan bahan tanpa pengawet membuat Jenju Bakery terus
            dipercaya warga Tangerang &amp; Jabodetabek sejak 2015.
          </p>
        </div>

        {/* 3 White Rounded Cards with Crisp Forest Green 1.5px Border */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {cards.map((card, index) => (
            <article
              key={card.id}
              className={`flex flex-col justify-between rounded-2xl border-[1.5px] border-forest bg-white p-6 shadow-xs ${
                index === 1 ? "md:translate-y-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-black tracking-widest text-forest uppercase">
                    {card.source}
                  </span>
                  <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-bold text-leaf">
                    {card.badge}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed font-medium text-forest sm:text-[15px]">
                  {card.quote}
                </p>
              </div>

              <div className="mt-5 border-t border-forest/10 pt-3.5">
                <p className="text-xs text-[var(--text-secondary)]">
                  {card.footnote}
                </p>
                {card.linkUrl && card.linkLabel ? (
                  <a
                    href={card.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-display text-xs font-extrabold tracking-wide text-bakery-orange uppercase hover:underline"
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
