import { BAKERY_INFO } from "@/data/bakery-info";

interface BakeryJsonLd {
  "@context": "https://schema.org";
  "@type": ["Bakery", "LocalBusiness"];
  name: string;
  alternateName: string;
  description: string;
  foundingDate: string;
  priceRange: string;
  servesCuisine: string[];
  telephone: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification";
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }[];
  aggregateRating: {
    "@type": "AggregateRating";
    ratingValue: string;
    bestRating: string;
    ratingCount: number;
  };
  sameAs: string[];
}

export function JsonLdSchema() {
  const schema: BakeryJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Bakery", "LocalBusiness"],
    name: BAKERY_INFO.brandName,
    alternateName: BAKERY_INFO.formerName,
    description:
      "Toko kue rumahan di Taman Poris Gaga, Cipondoh, Tangerang sejak 2015. Spesialis Bika Ambon Medan, aneka bolu lembut, brownies, bolen, dan hampers — 100% Halal & tanpa pengawet.",
    foundingDate: String(BAKERY_INFO.foundedYear),
    priceRange: "Rp3.000 - Rp178.000",
    servesCuisine: [
      "Indonesian Bakery",
      "Bika Ambon Medan",
      "Aneka Bolu Rumahan",
      "Hampers & Kue Kering",
    ],
    telephone: BAKERY_INFO.contact.publicWhatsAppDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Flamboyan VI No. 8 Blok F3, Taman Poris Gaga",
      addressLocality: "Cipondoh, Kota Tangerang",
      addressRegion: "Banten",
      postalCode: "15122",
      addressCountry: "ID",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "06:30",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "06:30",
        closes: "16:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      ratingCount: 803,
    },
    sameAs: [
      BAKERY_INFO.contact.instagramUrl,
      BAKERY_INFO.marketplaceLinks.tokopediaUrl,
      BAKERY_INFO.marketplaceLinks.shopeeUrl,
      BAKERY_INFO.marketplaceLinks.gofoodUrl,
      BAKERY_INFO.marketplaceLinks.grabfoodUrl,
      BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
    ],
  };

  const safeJson = JSON.stringify(schema).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
