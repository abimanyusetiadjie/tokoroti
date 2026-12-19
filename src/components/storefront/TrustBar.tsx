import { BadgePercent, ShieldCheck, Truck } from "lucide-react";

const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: "Fresh Baked & 100% Halal",
    description:
      "Dipanggang baru setiap pagi mulai 06.30 WIB tanpa bahan pengawet, memakai mentega pilihan sesuai resep keluarga sejak 2015.",
  },
  {
    icon: BadgePercent,
    title: "Harga Direct Lebih Hemat",
    description:
      "Pesan langsung lewat website ini hemat Rp6.000–Rp14.000 per kotak karena bebas biaya admin marketplace.",
  },
  {
    icon: Truck,
    title: "Kirim Instan Setiap Hari",
    description:
      "Kurir Instant & Sameday aktif setiap hari termasuk Minggu, atau ambil langsung hangat di toko Taman Poris Gaga.",
  },
] as const;

export function TrustBar() {
  return (
    <section
      aria-labelledby="why-jenju-heading"
      className="w-full bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="why-jenju-heading"
          className="text-center font-display text-2xl font-black tracking-tight text-forest uppercase sm:text-3xl"
        >
          Kenapa Pesan di Jenju Bakery?
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 md:grid-cols-3 lg:gap-12">
          {VALUE_PROPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-forest bg-sage text-forest shadow-xs">
                  <Icon className="h-7 w-7 stroke-[2]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-base font-black tracking-wide text-forest uppercase sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
