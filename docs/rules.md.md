# Development Rules & Coding Standards — Jenju Bakery

Aturan wajib ini harus dipatuhi selama proses pengembangan dan eksekusi kode di IDE/Antigravity.

---

## 1. Aturan Arsitektur & Batasan Lingkup
1. **100% Frontend Statis (Tanpa Backend):** Jangan membuat API Route database, jangan memasang Prisma/Supabase, dan jangan mencoba memanggil Open API Shopee/Tokopedia secara langsung. Seluruh data interaktif berjalan via Zustand + `localStorage`.
2. **Privasi Demo Wajib Aktif:** Pastikan `src/app/layout.tsx` selalu menyertakan `robots: { index: false, follow: false }` pada objek `metadata`.
3. **Pengaman Nomor WhatsApp:** Saat `NEXT_PUBLIC_DEMO_MODE=true`, tombol checkout WhatsApp **wajib** mengarah ke `NEXT_PUBLIC_DEMO_WA_NUMBER` (fallback ke pesan simulasi jika env belum diisi), bukan ke nomor resmi toko, agar tidak mengganggu operasional admin Jenju Bakery sebelum *deal*.

---

## 2. Aturan Kualitas Kode & TypeScript
1. **Zero TypeScript Errors:** Dilarang menggunakan tipe `any`. Semua props komponen, data produk, dan aksi Zustand harus bertipe ketat sesuai `schema.md`.
2. **Pemisahan Server vs Client Component:**
   - Biarkan `src/app/page.tsx` dan komponen statis (`HeroSection`, `BrandStorySection`, `LocationFooter`) sebagai Server Component jika tidak membutuhkan *state* interaktif.
   - Tambahkan `'use client'` hanya pada komponen yang menggunakan *hook*, Zustand, atau *event handler*.
3. **Anti Hydration Mismatch:** Setiap komponen yang merender data dari `useJenjuStore` (yang menggunakan `persist`) wajib menggunakan *guard* `isMounted` sebelum menampilkan angka dinamis dari `localStorage`.
4. **Format Mata Uang:** Seluruh nominal Rupiah wajib diformat melalui helper tunggal `formatIDR(amount)` (contoh: `Rp72.000`) dan diberi class `tabular-nums`.

---

## 3. Aturan UI/UX & Estetika
1. **Mobile-First:** Uji dan prioritaskan tampilan layar `375px` terlebih dahulu. Pastikan tidak ada *horizontal overflow* (`overflow-x-hidden` pada wrapper utama jika diperlukan).
2. **Konsistensi Palet:** Gunakan token warna hangat dari `design.md` (`#FAF7F2`, `#2B1E16`, `#A85A2A`, `#1F7A4C`). Jangan menggunakan warna biru default Tailwind (`bg-blue-600`) di halaman publik `/`.
3. **Aksesibilitas:** Semua tombol ikon wajib memiliki `aria-label`, semua gambar memiliki `alt` deskriptif, dan *touch target* minimal `44px`.
4. **Bahasa Indonesia Natural:** Seluruh teks UI, label tombol, pesan *toast*, dan format pesan WhatsApp menggunakan Bahasa Indonesia yang ramah, ringkas, dan natural untuk pelanggan toko kue Tangerang.

---

## 4. Urutan Eksekusi yang Disarankan
Eksekusi pembangunan proyek secara bertahap agar mudah diverifikasi:
1. **Setup Dasar:** Inisialisasi Next.js + Tailwind v4 + font (`Playfair Display` & `Plus Jakarta Sans`) + `globals.css` + `src/types/index.ts`.
2. **Data & Store:** Buat `src/data/bakery-info.ts`, `src/data/products.ts`, `src/data/mock-dashboard.ts`, `src/lib/formatters.ts`, `src/lib/whatsapp.ts`, dan `src/store/useJenjuStore.ts`.
3. **Surface A (`/`):** Bangun `DemoModeBanner`, `Navbar`, `HeroSection`, `HampersBanner`, `CatalogSection` + `ProductCard` + `VariantDialog`, `FloatingCartBar` + `CartDrawer`, `BrandStorySection`, dan `LocationFooter`.
4. **Surface B (`/demo-owner`):** Bangun `DashboardHeader`, `KpiCards`, `ChannelChart`, `CsvImportSimulator`, `OrderFeedTable`, `WarehouseStockTable`, dan `MiniPosPanel`.
5. **Verifikasi Akhir:** Jalankan `npm run build` dan pastikan *build* sukses tanpa error TypeScript maupun warning *hydration*.