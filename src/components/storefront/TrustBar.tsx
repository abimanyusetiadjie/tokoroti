import { Award, BadgePercent, ShieldCheck, Star } from "lucide-react";

const TRUST_ITEMS = [
  {
    id: "google",
    title: "4.9★ Google Maps",
    subtitle: "803+ ulasan pelanggan",
    icon: "star" as const,
  },
  {
    id: "sales",
    title: "5.161+ Kue Terjual",
    subtitle: "5.0★ Tokopedia & GoFood",
    icon: "award" as const,
  },
  {
    id: "halal",
    title: "100% Halal & Fresh",
    subtitle: "Tanpa bahan pengawet",
    icon: "shield" as const,
  },
  {
    id: "savings",
    title: "Harga Lebih Hemat",
    subtitle: "Hemat Rp6rb–Rp14rb/kotak",
    icon: "savings" as const,
  },
];

function TrustIcon({ icon }: { icon: (typeof TRUST_ITEMS)[number]["icon"] }) {
  switch (icon) {
    case "star":
      return (
        <Star
          className="h-5 w-5 fill-amber-500 text-amber-500"
          aria-hidden="true"
        />
      );
    case "award":
      return <Award className="h-5 w-5 text-amber-800" aria-hidden="true" />;
    case "shield":
      return (
        <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      );
    case "savings":
      return (
        <BadgePercent className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      );
  }
}

export function TrustBar() {
  return (
    <section
      aria-label="Keunggulan Jenju Bakery"
      className="border-y border-stone-200 bg-stone-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-stone-200/80 bg-white p-3.5 shadow-2xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100">
                <TrustIcon icon={item.icon} />
              </div>
              <div className="min-w-0">
                <p className="price-idr tabular-nums text-xs font-bold text-stone-900 sm:text-sm">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-stone-500 sm:text-xs">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
