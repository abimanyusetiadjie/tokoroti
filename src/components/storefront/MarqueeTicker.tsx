import { cn } from "@/lib/utils";

interface MarqueeTickerProps {
  variant?: "fresh" | "heritage";
  className?: string;
}

const FRESH_ITEMS = [
  { tag: "06.30 WIB", text: "BARU MATANG DARI OVEN SETIAP PAGI" },
  { tag: "100% HALAL", text: "TANPA PENGAWET · AMAN UNTUK ANAK & KELUARGA" },
  { tag: "HARGA RUMAHAN", text: "PESAN LANGSUNG HEMAT RP5.000–RP21.000/KOTAK" },
  { tag: "KIRIM TIAP HARI", text: "INSTAN, SAMEDAY, ATAU AMBIL DI PORIS GAGA" },
] as const;

const HERITAGE_ITEMS = [
  "DAPUR KELUARGA TAMAN PORIS GAGA SEJAK 2015",
  "100% HALAL & TANPA PENGAWET — AMAN UNTUK ANAK-ANAK",
  "RATING 4.9★ GOOGLE MAPS (803+ KELUARGA PUAS)",
  "5.161+ KOTAK KUE TERJUAL DI TOKOPEDIA & GOFOOD",
] as const;

export function MarqueeTicker({
  variant = "fresh",
  className,
}: MarqueeTickerProps) {
  if (variant === "heritage") {
    return (
      <div
        aria-label="Identitas dapur keluarga Jenju Bakery sejak 2015"
        className={cn(
          "w-full overflow-hidden border-y border-forest/15 bg-forest py-3 text-cream select-none",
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
      aria-label="Keunggulan kue rumahan segar setiap pagi"
      className={cn(
        "w-full overflow-hidden bg-forest py-2 text-white select-none",
        className
      )}
    >
      <div className="animate-jenju-marquee items-center">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center gap-7 pr-7"
          >
            {FRESH_ITEMS.map((item) => (
              <div
                key={`${dupIdx}-${item.tag}`}
                className="flex items-center gap-2.5"
              >
                <span className="rounded bg-white px-2 py-0.5 font-display text-[10px] font-black tracking-wider text-forest uppercase">
                  {item.tag}
                </span>
                <span className="font-display text-[11px] font-bold tracking-widest text-cream uppercase sm:text-xs">
                  {item.text}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-3 inline-block h-1.5 w-1.5 rounded-full bg-bakery-orange"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
