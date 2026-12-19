# Technical Architecture — Jenju Bakery Dual-Surface Prototype

## 1. Tech Stack
- **Framework:** Next.js 16 (App Router, Static Site Generation untuk `/`)
- **Bahasa:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **UI Primitives:** shadcn/ui (atau komponen Radix UI ringan: `Drawer`/`Sheet`, `Dialog`, `Tabs`, `Badge`)
- **Ikon:** `lucide-react`
- **Visualisasi Data:** `recharts` (khusus dimuat di `/demo-owner` sebagai *Client Component* agar bundle halaman publik `/` tetap sangat ringan)
- **State Management:** `zustand` dengan middleware `persist` (`localStorage`)
- **Deployment Target:** Vercel (Free Tier)

---

## 2. Struktur Folder Proyek

```text
src/
├── app/
│   ├── layout.tsx                    # Root layout, Google Fonts, metadata noindex, DemoModeBanner
│   ├── globals.css                   # Tailwind v4 imports & custom design tokens
│   ├── page.tsx                      # Surface A: Website Katalog Publik Jenju Bakery
│   └── demo-owner/
│       └── page.tsx                  # Surface B: Simulasi Dashboard Owner & Mini-POS
├── components/
│   ├── shared/
│   │   ├── DemoModeBanner.tsx        # Pita preview atas + switcher cepat / <-> /demo-owner
│   │   └── PriceDisplay.tsx          # Format Rupiah konsisten (tabular-nums + perbandingan marketplace)
│   ├── storefront/
│   │   ├── Navbar.tsx                # Logo Jenju Bakery, link section, tombol Cart desktop
│   │   ├── HeroSection.tsx           # Headline, CTA, Trust Bar (4.9★, 5.000+ terjual)
│   │   ├── HampersBanner.tsx         # Highlight Hampers Natal & Pesanan Partai
│   │   ├── CatalogSection.tsx        # Search + Sticky Category Tabs + Product Grid
│   │   ├── ProductCard.tsx           # Kartu produk dengan tombol tambah / stepper / modal varian
│   │   ├── VariantDialog.tsx         # Pemilih rasa/ukuran untuk produk bervarian
│   │   ├── FloatingCartBar.tsx       # Bar keranjang melayang di mobile
│   │   ├── CartDrawer.tsx            # Ringkasan belanja, form kirim, Kartu Ucapan +Rp3.000, WA CTA
│   │   ├── BrandStorySection.tsx     # Sejarah sejak 2015 & info liputan TangerangTV
│   │   └── LocationFooter.tsx        # Alamat Taman Poris Gaga, jam buka, link Google Maps & Sosmed
│   └── dashboard/
│       ├── DashboardHeader.tsx       # Judul, tombol kembali ke toko, filter periode, Reset Demo
│       ├── KpiCards.tsx              # 4 Kartu KPI utama (Omzet, Terjual, Stok Kritis, Hemat Admin)
│       ├── ChannelChart.tsx          # Grafik proporsi omzet per kanal (Recharts)
│       ├── CsvImportSimulator.tsx    # Tombol simulasi impor CSV Shopee/Tokped + animasi & toast
│       ├── OrderFeedTable.tsx        # Tabel transaksi terbaru lintas kanal
│       ├── WarehouseStockTable.tsx   # Tabel stok gudang + tombol + Restok
│       └── MiniPosPanel.tsx          # Simulasi kasir toko (8 produk terlaris)
├── data/
│   ├── bakery-info.ts                # Konstanta info toko, jam buka, link maps & marketplace
│   ├── products.ts                   # 23 SKU Jenju Bakery + varian
│   └── mock-dashboard.ts             # Dataset simulasi awal (orders, stok gudang, dummy CSV batch)
├── store/
│   └── useJenjuStore.ts              # Shared Zustand store (cart, orders, warehouseStock)
├── lib/
│   ├── formatters.ts                 # formatIDR(), formatDateID(), getStockStatus()
│   └── whatsapp.ts                   # buildWhatsAppOrderMessage() & buildWhatsAppUrl()
└── types/
    └── index.ts                      # Seluruh interface TypeScript
```

---

## 3. Alur Data & Interaksi Lintas Surface

1. **Alur Pembeli (`/`):**
   `ProductCard` → `useJenjuStore.addToCart()` → `FloatingCartBar` → `CartDrawer` → pengguna mengisi form & klik **"Pesan via WhatsApp"** → `useJenjuStore.recordDirectWebOrder(form)` mencatat pesanan + memotong stok gudang → `window.open(waUrl, '_blank')` membuka WhatsApp dengan teks pesanan rapi.
2. **Alur Owner (`/demo-owner`):**
   - Membaca `orders` dan `warehouseStock` dari `useJenjuStore` yang sama.
   - Pesanan dari `/` langsung muncul di `OrderFeedTable`, menaikkan `Total Omzet Gabungan` dan `Estimasi Hemat Biaya Admin` di `KpiCards`, serta menurunkan angka stok di `WarehouseStockTable`.
   - Klik `CsvImportSimulator` → memanggil `simulateMarketplaceCsvImport()` → menambah 3 transaksi Shopee/Tokped + memotong stok.
   - Klik `MiniPosPanel` → memanggil `recordWalkInOrder()` → menambah transaksi `WALK_IN` + memotong stok.

---

## 4. Environment Variables (`.env.local`)
```env
# Aktifkan pita Preview Mode & tautan cepat ke /demo-owner
NEXT_PUBLIC_DEMO_MODE=true

# Nomor WhatsApp pengujian selama masa demo (format internasional tanpa +, misal 6281234567890)
NEXT_PUBLIC_DEMO_WA_NUMBER=6281234567890

# Nomor WhatsApp resmi toko (dipakai saat NEXT_PUBLIC_DEMO_MODE=false)
NEXT_PUBLIC_STORE_WA_NUMBER=6282213676768
```

---

## 5. Penanganan Hydration & Performa
- Karena Zustand `persist` membaca `localStorage` di sisi klien, bungkus pembacaan *state* yang tampil di render awal (seperti angka *badge* keranjang dan tabel dashboard) dengan *mounted check* (`useEffect`) agar terbebas dari Next.js *hydration mismatch*.
- Komponen `Recharts` hanya diimpor di dalam `/demo-owner` sehingga tidak menambah ukuran JavaScript pada halaman publik `/`.