import { Award, BadgePercent, ShieldCheck, Star } from "lucide-react";

interface TrustStripItem {
  id: string;
  title: string;
  subtitle: string;
  icon: "star" | "award" | "shield" | "savings";
}

const TRUST_STRIP_ITEMS: readonly TrustStripItem[] = [
  {
    id: "google-maps",
    title: "4.9★ Google Maps",
    subtitle: "800+ ulasan pelanggan asli",
    icon: "star",
  },
  {
    id: "online-sales",
    title: "5.000+ Kue Terjual Online",
    subtitle: "5.0★ Tokopedia & 5.0★ GoFood",
    icon: "award",
  },
  {
    id: "halal-fresh",
    title: "100% Halal & Tanpa Pengawet",
    subtitle: "Bahan pilihan, panggang tiap pagi",
    icon: "shield",
  },
  {
    id: "direct-savings",
    title: "Harga Direct Lebih Hemat",
    subtitle: "Lebih terjangkau dari marketplace",
    icon: "savings",
  },
] as const;

function TrustIcon({ icon }: { icon: TrustStripItem["icon"] }) {
  switch (icon) {
    case "star":
      return (
        <Star
          className="h-4 w-4 fill-[var(--accent-caramel)] text-[var(--accent-caramel)] sm:h-5 sm:w-5"
          aria-hidden="true"
        />
      );
    case "award":
      return (
        <Award
          className="h-4 w-4 text-[var(--accent-caramel)] sm:h-5 sm:w-5"
          aria-hidden="true"
        />
      );
    case "shield":
      return (
        <ShieldCheck
          className="h-4 w-4 text-[var(--wa-green)] sm:h-5 sm:w-5"
          aria-hidden="true"
        />
      );
    case "savings":
      return (
        <BadgePercent
          className="h-4 w-4 text-[var(--wa-green)] sm:h-5 sm:w-5"
          aria-hidden="true"
        />
      );
  }
}

export function TrustBar() {
  return (
    <section
      aria-label="Keunggulan dan reputasi Jenju Bakery"
      className="border-y border-[var(--border-warm)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {TRUST_STRIP_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-2.5 rounded-xl border border-[var(--border-warm)]/80 bg-[var(--bg-cream)]/60 p-3 sm:items-center sm:gap-3 sm:p-3.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] ring-1 ring-[var(--border-warm)] sm:h-10 sm:w-10">
                <TrustIcon icon={item.icon} />
              </div>
              <div className="min-w-0">
                <p className="price-idr tabular-nums text-xs font-bold leading-snug text-[var(--text-primary)] sm:text-sm">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)] sm:text-xs">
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
