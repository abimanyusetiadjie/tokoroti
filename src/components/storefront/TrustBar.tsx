import { BadgePercent, HeartHandshake, Truck } from "lucide-react";

const VALUE_PROPS = [
  {
    icon: HeartHandshake,
    title: "Aman Untuk Anak & Keluarga",
    description:
      "100% Halal, tanpa bahan pengawet dan tanpa pemanis buatan — memakai telur segar serta mentega pilihan yang dipanggang baru tiap pagi.",
  },
  {
    icon: BadgePercent,
    title: "Harga Resmi & Transparan",
    description:
      "Daftar harga resmi langsung dari dapur Taman Poris Gaga tanpa biaya tersembunyi — praktis untuk konsumsi harian maupun acara keluarga.",
  },
  {
    icon: Truck,
    title: "Siap Antar Hangat Tiap Hari",
    description:
      "Bisa ambil langsung hangat di Taman Poris Gaga atau dikirim lewat kurir Instan & Sameday setiap hari mulai 06.30 WIB.",
  },
] as const;

export function TrustBar() {
  return (
    <section
      id="keunggulan"
      aria-labelledby="why-jenju-heading"
      className="scroll-mt-24 w-full bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="why-jenju-heading"
          className="text-center font-display text-2xl font-black tracking-tight text-forest uppercase sm:text-3xl"
        >
          Kenapa Banyak Keluarga Pilih Jenju Bakery?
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
