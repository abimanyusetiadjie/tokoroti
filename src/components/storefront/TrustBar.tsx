interface TrustLedgerItem {
  id: string;
  figure: string;
  label: string;
  detail: string;
}

const TRUST_LEDGER_ITEMS: readonly TrustLedgerItem[] = [
  {
    id: "google-maps",
    figure: "4.9★",
    label: "Google Maps",
    detail: "803+ ulasan pelanggan asli",
  },
  {
    id: "online-sales",
    figure: "5.161+",
    label: "Kue Terjual Online",
    detail: "5.0★ Tokopedia & 5.0★ GoFood",
  },
  {
    id: "halal-fresh",
    figure: "100%",
    label: "Halal & Tanpa Pengawet",
    detail: "Dipanggang hangat mulai 06.30 WIB",
  },
  {
    id: "direct-savings",
    figure: "Direct",
    label: "Harga Langsung Dapur",
    detail: "Hemat Rp6.000–Rp14.000/kotak",
  },
] as const;

export function TrustBar() {
  return (
    <section
      aria-label="Reputasi dan jaminan kualitas Jenju Bakery"
      className="border-b border-[var(--border-warm)] bg-[var(--bg-cream)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-[var(--border-warm)] lg:grid-cols-4 lg:divide-x">
          {TRUST_LEDGER_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col items-center px-3 py-6 text-center sm:px-6 sm:py-8 ${
                index >= 2 ? "border-t border-[var(--border-warm)] lg:border-t-0" : ""
              } ${index % 2 === 1 ? "border-l border-[var(--border-warm)] lg:border-l" : ""}`}
            >
              <p className="price-idr tabular-nums font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {item.figure}
              </p>
              <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-caramel)] uppercase sm:text-[11px]">
                {item.label}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)] sm:text-xs">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
