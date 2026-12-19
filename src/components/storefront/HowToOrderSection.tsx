import { CalendarCheck, MessageCircle, ShoppingBag } from "lucide-react";

const ORDER_STEPS = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "Pilih Kue Kesukaan",
    description:
      "Klik tombol Tambah pada kue favorit keluarga Anda, lalu pilih varian rasa atau ukuran loyang yang pas.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Atur Jadwal & Ucapan",
    description:
      "Buka keranjang, tulis nama pemesan, pilih Ambil di Toko / Kurir Instan / Sameday, dan tambahkan Kartu Ucapan (+Rp3.000) bila perlu.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Lanjut ke WhatsApp",
    description:
      "Klik Pesan via WhatsApp — daftar belanja dan total harga langsung rapi dan siap dibantu admin dapur kami.",
  },
] as const;

export function HowToOrderSection() {
  return (
    <section
      id="cara-pesan"
      aria-labelledby="how-to-order-heading"
      className="scroll-mt-24 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase">
            Mudah &amp; Ramah Untuk Semua
          </span>
          <h2
            id="how-to-order-heading"
            className="mt-3 font-display text-3xl font-black tracking-tight text-forest uppercase sm:text-4xl"
          >
            Cara Pesan Dalam 3 Langkah
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
            Tanpa perlu bikin akun atau install aplikasi — cukup pilih kue dari
            HP dan langsung terhubung ke dapur Taman Poris Gaga.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 lg:gap-6">
          {ORDER_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col rounded-2xl border border-forest/12 bg-white p-6 shadow-2xs transition-colors hover:border-forest/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-black text-bakery-orange">
                    {step.number}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-extrabold text-forest uppercase">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
