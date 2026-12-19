# Design System & UI Guidelines — Jenju Bakery

Dokumen ini menjadi acuan visual tunggal untuk membangun **Surface A (`/`)** bergaya *Warm Editorial Heritage* dan **Surface B (`/demo-owner`)** bergaya *Clean Operational Dashboard*.

---

## 1. Filosofi Visual
- **Surface A (`/`):** Hangat, terang, menggugah selera, dan menonjolkan citra resep rumahan terpercaya sejak 2015. Hindari warna dingin (biru korporat, ungu neon) dan hindari *dark mode* pada etalase kue.
- **Surface B (`/demo-owner`):** Bersih, padat informasi namun lega, kontras angka tinggi, dan tetap mewarisi warna aksen karamel Jenju Bakery agar terasa dalam satu ekosistem.

---

## 2. Color Tokens

### Surface A — Storefront Palette
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--bg-cream` | `#FAF7F2` | Latar belakang utama halaman (*Warm Flour*) |
| `--bg-surface` | `#FFFFFF` | Permukaan kartu produk, *modal*, dan *drawer* |
| `--border-warm` | `#EAE2D6` | Garis tepi kartu, pembatas *section*, *input border* |
| `--text-primary` | `#2B1E16` | Judul, nama produk, harga (*Dark Espresso*) |
| `--text-secondary` | `#6E5D52` | Deskripsi produk, alamat, jam buka (*Warm Cocoa*) |
| `--accent-caramel` | `#A85A2A` | Tombol CTA utama, tab aktif, *badge Best Seller* |
| `--accent-caramel-hover` | `#8C471E` | State *hover* tombol utama |
| `--accent-soft` | `#F5E9DF` | Latar *badge* halus, *highlight* banner hampers |
| `--wa-green` | `#1F7A4C` | Khusus tombol **Pesan via WhatsApp** (*Forest Green*) |
| `--wa-green-hover` | `#17603B` | State *hover* tombol WhatsApp |

### Surface B — Dashboard Status Colors
| Status / Kanal | Warna Latar | Warna Teks |
| :--- | :--- | :--- |
| `AMAN` / `DIRECT_WEB` | `#E8F5EE` | `#1F7A4C` |
| `MENIPIS` / `SHOPEE` | `#FFF3E6` | `#C2571A` |
| `KRITIS` | `#FDECEC` | `#B91C1C` |
| `TOKOPEDIA` | `#ECFDF5` | `#047857` |
| `GOFOOD` | `#FEF2F2` | `#DC2626` |
| `WALK_IN` | `#F3EFEA` | `#4A372B` |

---

## 3. Tipografi
Muat menggunakan `next/font/google` di `src/app/layout.tsx`:
- **Display / Heading:** `Playfair Display` (weight `600`, `700`) → CSS variable `--font-serif`.
- **Body / UI / Angka:** `Plus Jakarta Sans` (weight `400`, `500`, `600`, `700`) → CSS variable `--font-sans`.
- **Aturan Angka Harga & KPI:** Wajib menggunakan utilitas Tailwind `tabular-nums` pada seluruh nominal Rupiah (`Rp72.000`) dan angka KPI agar sejajar rapi.

---

## 4. Layout, Spacing & Responsive Rules (Mobile-First)
- **Container Max Width:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Grid Katalog Produk:**
  - Mobile (`< 640px`): `grid-cols-2 gap-3`
  - Tablet (`640px–1023px`): `grid-cols-3 gap-4`
  - Desktop (`>= 1024px`): `grid-cols-4 gap-6`
- **Touch Target Minimum:** Semua tombol interaktif (`+ Tambah`, `- / +`, tab kategori, tombol *drawer*) minimal `44px` tinggi/lebar area kliknya agar nyaman ditekan jempol di HP.
- **Sticky Navigation:**
  - *DemoModeBanner* di paling atas (tinggi `36px–40px`).
  - *Sticky Category Tabs* menempel rapi saat *scroll* katalog dengan `overflow-x-auto no-scrollbar`.
  - *Floating Cart Bar* menempel di `bottom-4 inset-x-4` pada layar *mobile* (dengan `z-40` dan *shadow* lembut).

---

## 5. Anatomi Komponen Kunci

### Kartu Produk (`ProductCard`)
1. Wadah gambar `aspect-[4/5]` atau `aspect-square` dengan `rounded-xl overflow-hidden bg-[#F3ECE1]`.
2. *Badge* pojok kiri atas (`Best Seller` / `Hampers`) dengan sudut `rounded-full` dan teks `text-[11px] font-semibold`.
3. Nama produk (`font-semibold text-[#2B1E16] line-clamp-2`) + info ukuran (`text-xs text-[#6E5D52]`).
4. Blok harga: Harga Direct tebal (`text-sm sm:text-base font-bold tabular-nums`) + harga *marketplace* dicoret kecil di sampingnya (`text-xs line-through text-[#9A8B80]`).
5. Tombol aksi di bagian bawah kartu: `+ Tambah` penuh lebar, atau stepper `- [qty] +` saat item sudah ada di keranjang.

### Visual Aset Placeholder (Selama Foto Asli Belum Dimasukkan)
- Selama foto produk asli belum diunggah ke `public/images/products/`, gunakan *fallback* visual estetik bergradasi hangat (`#EFE5D8` ke `#E5D3BE`) dengan ikon kue/loyang halus dan label kategori, **jangan gunakan gambar rusak (`broken image`) atau foto stok acak yang tidak relevan**.