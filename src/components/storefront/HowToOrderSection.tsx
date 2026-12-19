import { ClipboardList, MessageCircle, ShoppingBag } from "lucide-react";

const ORDER_STEPS = [
  {
    step: "1",
    title: "Pilih Kue & Varian",
    description:
      "Pilih Bika Ambon Medan, aneka bolu, brownies, atau hampers favorit Anda dari katalog, lalu masukkan ke keranjang.",
    icon: "bag" as const,
  },
  {
    step: "2",
    title: "Isi Data & Jadwal Kirim",
    description:
      "Tentukan ambil langsung di toko (Taman Poris Gaga), kurir Instan, Sameday, atau Reguler. Bisa tambahkan Kartu Ucapan (+Rp3.000).",
    icon: "form" as const,
  },
  {
    step: "3",
    title: "Konfirmasi via WhatsApp",
    description:
      "Klik tombol Pesan via WhatsApp — rincian pesanan otomatis terformat rapi dan langsung terkirim ke admin kami untuk konfirmasi.",
    icon: "wa" as const,
  },
];

function StepIcon({ icon }: { icon: (typeof ORDER_STEPS)[number]["icon"] }) {
  switch (icon) {
    case "bag":
      return <ShoppingBag className="h-5 w-5 text-amber-800" aria-hidden="true" />;
    case "form":
      return (
        <ClipboardList className="h-5 w-5 text-amber-800" aria-hidden="true" />
      );
    case "wa":
      return (
        <MessageCircle className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      );
  }
}

export function HowToOrderSection() {
  return (
    <section
      id="cara-pesan"
      aria-labelledby="how-to-order-heading"
      className="scroll-mt-24 border-y border-stone-200 bg-white py-12 sm:scroll-mt-28 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="how-to-order-heading"
            className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
          >
            Cara Pesan
          </h2>
          <p className="mt-1 text-sm text-stone-600 sm:text-base">
            Pesan langsung dari website dalam 3 langkah mudah tanpa perlu buat
            akun.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {ORDER_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-xl border border-stone-200 bg-stone-50/70 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-2xs ring-1 ring-stone-200">
                  <StepIcon icon={item.icon} />
                </div>
                <span className="price-idr tabular-nums rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  Langkah {item.step}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold text-stone-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
