import type { BakeryInfo } from "@/types";

export const GREETING_CARD_PRICE = 3000;
export const MARKETPLACE_ADMIN_FEE_RATE = 0.09;

export const BAKERY_INFO: BakeryInfo = {
  brandName: "Jenju Bakery",
  formerName: "Biengo Bakery",
  foundedYear: 2015,
  tagline: "Fresh Baked Setiap Hari Sejak 2015 — Halal & Tanpa Pengawet",
  address: {
    street: "Jl. Flamboyan VI No. 8 Blok F3",
    area: "Taman Poris Gaga, Cipondoh",
    city: "Kota Tangerang, Banten",
    full: "Jl. Flamboyan VI No. 8 Blok F3, Taman Poris Gaga, Cipondoh, Kota Tangerang",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jenju+Bakery+Taman+Poris+Gaga+Cipondoh+Tangerang",
  },
  operatingHours: {
    weekdayLabel: "Senin – Sabtu",
    weekdayHours: "06.30 – 20.00 WIB",
    holidayLabel: "Minggu & Tanggal Merah",
    holidayHours: "06.30 – 16.00 WIB",
  },
  contact: {
    publicWhatsAppDisplay: "+62 822-1367-6768",
    publicWhatsAppNumber: "6282213676768",
    instagramHandle: "@jenjubakery",
    instagramUrl: "https://www.instagram.com/jenjubakery/",
    linktreeUrl: "https://linktr.ee/JenjuBakery",
  },
  marketplaceLinks: {
    tokopediaUrl: "https://www.tokopedia.com/search?q=jenju+bakery",
    shopeeUrl: "https://shopee.co.id/jenjubakery",
    gofoodUrl: "https://gofood.co.id/tangerang/restaurants?q=jenju+bakery",
    grabfoodUrl: "https://food.grab.com/id/id/restaurants?search=jenju%20bakery",
    shopeefoodUrl: "https://shopee.co.id/m/shopeefood",
  },
  trustMetrics: [
    {
      id: "google-maps",
      value: "4.9★",
      label: "Google Maps",
      detail: "803+ ulasan pelanggan",
    },
    {
      id: "tokopedia",
      value: "5.0★",
      label: "Tokopedia",
      detail: "5.161+ produk terjual",
    },
    {
      id: "gofood",
      value: "5.0★",
      label: "GoFood",
      detail: "700+ penilaian rasa enak",
    },
    {
      id: "halal",
      value: "100%",
      label: "Halal & Tanpa Pengawet",
      detail: "Dipanggang segar tiap pagi",
    },
  ],
  deliverySchedules: [
    {
      method: "PICKUP",
      label: "Ambil di Toko (Pickup)",
      availability: "Setiap hari sesuai jam operasional",
      description:
        "Ambil langsung hangat dari dapur Taman Poris Gaga tanpa biaya kirim.",
    },
    {
      method: "INSTANT",
      label: "Kurir Instan",
      availability: "Setiap hari termasuk Minggu (07.00 – 19.00 WIB)",
      description:
        "Rekomendasi terbaik untuk Bika Ambon & bolu segar area Tangerang dan Jabodetabek.",
    },
    {
      method: "SAMEDAY",
      label: "Kurir Sameday",
      availability: "Setiap hari termasuk Minggu (batas order 14.00 WIB)",
      description:
        "Ongkir lebih hemat, tiba di hari yang sama dalam estimasi 6–8 jam.",
    },
    {
      method: "REGULER",
      label: "Pengiriman Reguler",
      availability: "Senin – Sabtu",
      description:
        "Tersedia untuk kue kering, hampers, dan varian tertentu dengan pengemasan aman.",
    },
  ],
  mediaCoverage: [
    {
      publisher: "Pemkot Tangerang & TangerangTV",
      year: 2024,
      title:
        "Kisah Kuliner Rumahan Jenju Bakery (dulu Biengo Bakery) Asal Cipondoh",
      summary:
        "Diliput secara resmi oleh Pemkot Tangerang dan TangerangTV sebagai UMKM kue rumahan favorit sejak 2015 yang dikenal dengan Bika Ambon Medan bersarang lembut dan aneka bolu tanpa pengawet.",
      referenceUrl:
        "https://www.tangerangkota.go.id/berita?q=jenju+bakery",
    },
  ],
  pricingNote: {
    greetingCardPrice: GREETING_CARD_PRICE,
    marketplaceAdminFeeRate: MARKETPLACE_ADMIN_FEE_RATE,
    savingsRangeLabel: "Hemat Rp5.000–Rp21.000/kotak dibanding marketplace",
  },
};
