# Product Requirements Document (PRD) — Jenju Bakery Dual-Surface Prototype

## 1. Ringkasan Proyek
**Jenju Bakery** (sebelumnya Biengo Bakery, berdiri sejak 2015 di Taman Poris Gaga, Cipondoh, Tangerang) adalah usaha kue rumahan dengan reputasi online sangat kuat (4.9★ Google Maps, 5.0★ Tokopedia dengan 5.161+ produk terjual, 4.9★ Shopee, 5.0★ GoFood), namun saat ini belum memiliki website resmi dan masih bergantung pada Linktree.

Proyek ini membangun **Dual-Surface Prototype** berbasis 100% *frontend* statis (tanpa *backend*):
1. **Surface A — Website Katalog Publik (`/`)**: 95% siap produksi. Menggantikan Linktree, menaikkan citra *brand*, dan mendorong *repeat order* langsung via WhatsApp dengan harga lebih hemat dibanding *marketplace*.
2. **Surface B — Simulasi Dashboard Owner (`/demo-owner`)**: Simulasi interaktif untuk mendemokan kemudahan pemantauan omzet *multi-channel* (Kasir Toko, Shopee, Tokopedia, GoFood, Direct Web) dan stok gudang dari jarak jauh (owner berdomisili di Banjar Wijaya).

Kedua *surface* terhubung secara lokal menggunakan *shared client state* (Zustand + `localStorage`) sehingga pesanan yang disimulasikan di `/` langsung tercatat dan memotong stok di `/demo-owner`.

---

## 2. Profil Bisnis & Data Faktual
- **Nama Brand:** Jenju Bakery (dulu Biengo Bakery, sejak 2015)
- **Alamat:** Jl. Flamboyan VI No. 8 Blok F3, Taman Poris Gaga, Cipondoh, Kota Tangerang
- **Jam Operasional:** Senin–Sabtu `06.30–20.00 WIB` | Minggu & Tanggal Merah `06.30–16.00 WIB`
- **Kontak Publik:** WhatsApp `+62 822-1367-6768` *(Catatan: selama mode demo, checkout diarahkan ke `NEXT_PUBLIC_DEMO_WA_NUMBER` agar tidak mengganggu admin toko)*
- **Social Proof:**
  - Google Maps: `4.9 / 5.0` (803+ ulasan)
  - Tokopedia: `5.0 / 5.0` (5.161+ produk terjual, 1.593 ulasan)
  - Shopee: `4.9 / 5.0` (28 produk aktif)
  - GoFood: `5.0 / 5.0` (700+ penilaian rasa enak)
  - Media: Diliput Pemkot Tangerang & TangerangTV (2024)
- **Keunggulan Harga Direct:** Selisih harga jual di *marketplace* lebih mahal Rp6.000–Rp14.000/kotak dibanding harga langsung/toko.

---

## 3. Lingkup Fitur — Surface A: Website Publik (`/`)

### 3.1. Demo Mode Banner & Privasi
- Pita tipis di bagian paling atas layar (aktif jika `NEXT_PUBLIC_DEMO_MODE=true`): *"Draft Preview Konsep — Jenju Bakery (Belum Dipublikasikan)"* dilengkapi tombol navigasi cepat **"Buka Mode Owner →"** (`/demo-owner`).
- Metadata wajib memasang `robots: { index: false, follow: false }` agar tidak terindeks mesin pencari sebelum disetujui owner.

### 3.2. Hero Section & Trust Bar
- *Headline*: *"Fresh Baked Setiap Hari Sejak 2015 — Halal & Tanpa Pengawet"*.
- *Subheadline*: Menekankan resep khas Bika Ambon Medan dan aneka bolu rumahan Tangerang dengan harga pesan langsung lebih hemat dari *marketplace*.
- *Primary CTA*: **"Lihat Menu & Pesan"** (smooth scroll ke katalog).
- *Trust Bar*: 3–4 metrik nyata (`4.9★ Google Maps`, `5.000+ Kue Terjual`, `100% Halal & Tanpa Pengawet`, `Taman Poris Gaga`).

### 3.3. Banner Hampers & Pesanan Partai
- *Highlight section* khusus **Hampers Natal & Pesanan Partai/Arisan/Snack Box** dengan tombol CTA langsung memfilter kategori `Hampers & Kue Kering` atau membuka chat konsultasi pesanan besar.

### 3.4. Katalog Interaktif (5 Kategori)
- *Sticky Horizontal Category Tabs* di bagian atas saat di-*scroll*:
  1. `Semua`
  2. `Bika Ambon`
  3. `Aneka Bolu`
  4. `Brownies & Lapis`
  5. `Rolen & Roti`
  6. `Hampers & Kue Kering`
- Pencarian nama produk ringan (*client-side search*).
- **Kartu Produk:** Foto rasio `4:5` atau `1:1`, *badge* opsional (`Best Seller`, `Hampers`, `Favorit`), nama kue, ukuran/varian, harga *direct* (dengan coretan/catatan perbandingan harga *marketplace* jika relevan), tombol `+ Tambah` yang berubah menjadi kontrol stepper `- qty +`.
- Produk dengan varian rasa/ukuran membuka *Variant Selector Dialog/Sheet* sederhana sebelum masuk keranjang.

### 3.5. Keranjang Belanja & Generator WhatsApp
- **Floating Sticky Cart Bar (Mobile-First):** Muncul otomatis saat item keranjang $\ge 1$, menampilkan jumlah item, subtotal, dan tombol **"Lanjut Pesan"**.
- **Cart Drawer / Sheet:**
  - Daftar item, ubah jumlah, hapus item.
  - Pilihan metode pengambilan/pengiriman: `Ambil di Toko (Pickup)`, `Kurir Instan`, `Sameday`, `Reguler (Senin–Sabtu)`.
  - Input Nama Pemesan & Tanggal Kirim/Ambil.
  - *Upsell Checkbox*: **Tambah Kartu Ucapan (+Rp3.000)** yang memunculkan *textarea* isi ucapan saat dicentang.
  - Kalkulasi total otomatis + tampilan estimasi penghematan dibanding beli di *marketplace*.
  - Tombol **"Pesan via WhatsApp"**:
    1. Menyusun pesan WhatsApp terformat rapi dan membuka `https://wa.me/...`.
    2. **Efek Demo:** Otomatis mencatat transaksi baru dengan kanal `DIRECT_WEB` ke Zustand Store dan memotong stok gudang terkait di `/demo-owner`.

### 3.6. Cerita Brand, Liputan & Lokasi
- Ringkasan perjalanan Biengo Bakery (2015) → Jenju Bakery.
- Kartu informasi liputan TangerangTV & tautan kanal resmi (Shopee, Tokopedia, GoFood, Instagram `@jenjubakery`).
- Info jam operasional, jadwal pengiriman, alamat lengkap Taman Poris Gaga, dan tombol buka Google Maps.

---

## 4. Lingkup Fitur — Surface B: Simulasi Dashboard Owner (`/demo-owner`)

### 4.1. Header & Filter Periode
- Tombol kembali ke Website Publik (`← Lihat Website Toko`).
- *Segmented Control* filter periode: `Hari Ini` | `7 Hari` | `Bulan Ini`. Mengubah seluruh KPI, grafik, dan tabel secara instan.
- Tombol **"Reset Data Demo"** di *footer* atau *header* untuk mengembalikan *state* simulasi ke kondisi awal yang bersih sebelum presentasi.

### 4.2. 4 Kartu KPI Inti
1. **Total Omzet Gabungan:** Total rupiah dari semua kanal (`Walk-in`, `Shopee`, `Tokopedia`, `GoFood`, `Direct Web`).
2. **Total Kue Terjual:** Jumlah kotak/loyang keluar + label produk terlaris (*Top Mover*).
3. **Peringatan Stok Gudang:** Jumlah item berstatus `Menipis` atau `Kritis`.
4. **Estimasi Hemat Biaya Admin:** Kalkulasi penghematan 9% dari seluruh pesanan `Direct Web` dibanding jika transaksi terjadi di *marketplace*.

### 4.3. Grafik Multi-Channel & Simulasi Import CSV
- Grafik proporsi omzet per kanal menggunakan `Recharts` (responsif di *mobile* dan *desktop*).
- **Tombol "Simulasi Import Laporan Shopee/Tokped (.CSV)"**:
  - Menampilkan status *loading* singkat (~800ms).
  - Menambahkan 3 pesanan simulasi baru dari Shopee/Tokopedia ke daftar transaksi.
  - Otomatis menaikkan omzet KPI dan mengurangi stok gudang produk terkait.
  - Menampilkan *toast* konfirmasi keberhasilan impor.

### 4.4. Tab Operasional (3 Tab)
1. **Tab Ringkasan Pesanan:** Tabel transaksi terbaru lintas kanal dengan *badge* warna per kanal (`Walk-in`, `Shopee`, `Tokopedia`, `GoFood`, `Direct Web`), waktu, rincian item, dan total. Pesanan dari `/` langsung muncul di baris paling atas.
2. **Tab Stok Gudang:** Daftar kue jadi (*Bika Ambon Sedang, Bolu Marmer, Box Hampers Natal, dll.*) dan bahan baku utama (*Telur, Mentega, Tepung, Gula Aren*) dengan status `Aman`, `Menipis`, `Kritis`, serta tombol **`+ Restok`** interaktif.
3. **Tab Mini-POS (Simulasi Kasir Toko):** Grid cepat berisi 8 produk terlaris. Sekali klik **"Catat Penjualan Kasir"** akan menambah omzet `Walk-in`, mencatat transaksi baru, dan langsung memotong stok gudang.

---

## 5. Kriteria Keberhasilan (Acceptance Criteria)
- Waktu muat halaman `/` cepat, responsif sempurna di layar *mobile* (`375px`) hingga *desktop* (`1440px`).
- Tidak ada *broken link*, tidak ada error *console*, dan tidak ada *hydration mismatch*.
- Alur *end-to-end* demo berjalan mulus: pesan kue di `/` → format WA valid → buka `/demo-owner` → pesanan langsung terlihat di tabel, KPI bertambah, stok gudang berkurang.
- Simulasi Import CSV dan Mini-POS memperbarui KPI dan stok secara *real-time* di sisi klien.