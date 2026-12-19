import { cn } from "@/lib/utils";

interface MarqueeTickerProps {
  variant?: "fresh" | "heritage";
  className?: string;
}

const FRESH_ITEMS = [
  { tag: "06.30 WIB", text: "FRESH BAKED SETIAP PAGI" },
  { tag: "100% HALAL", text: "TANPA BAHAN PENGAWET" },
  { tag: "TIAP HARI", text: "KURIR INSTAN & SAMEDAY TERSEDIA" },
  { tag: "DIRECT WEB", text: "HEMAT RP6.000–RP14.000 PER KOTAK" },
] as const;

const HERITAGE_ITEMS = [
  "DIPANGGANG SEGAR SEJAK 2015 — TAMAN PORIS GAGA, TANGERANG",
  "RATING 4.9★ GOOGLE MAPS (803+ ULASAN PELANGGAN)",
  "5.161+ KUE TERJUAL DI TOKOPEDIA & GOFOOD",
  "RESEP KELUARGA HALAL & TANPA PENGAWET",
] as const;

export function MarqueeTicker({
  variant = "fresh",
  className,
}: MarqueeTickerProps) {
  if (variant === "heritage") {
    return (
      <div
        aria-label="Identitas Jenju Bakery sejak 2015"
        className={cn(
          "w-full overflow-hidden border-y border-forest/15 bg-forest py-3.5 text-cream select-none",
          className
        )}
      >
        <div className="animate-jenju-marquee items-center">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {HERITAGE_ITEMS.map((line) => (
                <div
                  key={`${dupIdx}-${line}`}
                  className="flex items-center gap-8"
                >
                  <span className="font-display text-xs font-extrabold tracking-widest uppercase sm:text-sm">
                    {line}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-bakery-orange"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Informasi pengiriman dan keunggulan harian"
      className={cn(
        "w-full overflow-hidden bg-forest py-3 text-white select-none",
        className
      )}
    >
      <div className="animate-jenju-marquee items-center">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {FRESH_ITEMS.map((item) => (
              <div
                key={`${dupIdx}-${item.tag}`}
                className="flex items-center gap-3"
              >
                <span className="rounded bg-white px-2 py-0.5 font-display text-[11px] font-black tracking-wider text-forest uppercase">
                  {item.tag}
                </span>
                <span className="font-display text-xs font-bold tracking-widest text-cream uppercase">
                  {item.text}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-4 inline-block h-1.5 w-1.5 rounded-full bg-bakery-orange"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
