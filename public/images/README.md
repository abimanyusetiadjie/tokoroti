# Panduan Aset Foto Produk — Jenju Bakery

Website Jenju Bakery sudah dilengkapi **fallback visual editorial hangat** (`ProductImage.tsx`) sehingga halaman tetap tampil rapi tanpa ikon *broken image* maupun error 404 sebelum foto asli diunggah.

Begitu file foto `.webp` asli diletakkan di folder `public/images/products/` dengan nama yang sesuai di bawah ini, website akan **otomatis menampilkan foto produk asli** (termasuk foto *Hero* dari `bika-sedang.webp`).

---

## Standar Optimasi Gambar
- **Lokasi Folder:** `public/images/products/`
- **Format:** `.webp`
- **Target Ukuran File:** **< 100 KB per gambar** (gunakan [Squoosh](https://squoosh.app/) atau `cwebp -q 80`)
- **Rasio Ideal:** `4:5` (*portrait*, rekomendasi `800×1000 px`) agar seragam pada kartu katalog mobile maupun desktop
- **Pencahayaan:** Hangat/natural, latar terang/netral agar selaras dengan palet *Warm Cream* (`#FAF7F2`)

---

## Daftar Lengkap 28 File Foto Produk (`.webp`)

### 1. Bika Ambon (5 SKU)
| No | Nama Produk | Nama File Target (`public/images/products/...`) |
| :-: | :--- | :--- |
| 1 | Bika Ambon Medan Sedang (17×17 cm) *(juga dipakai di Hero)* | `bika-sedang.webp` |
| 2 | Bika Ambon Medan Kecil (15×10 cm) | `bika-kecil.webp` |
| 3 | Bika Ambon Medan Besar (22×22 cm) | `bika-besar.webp` |
| 4 | Bika Ambon Medan Oval | `bika-oval.webp` |
| 5 | Bika Ambon Mini Box (Isi 6 Pcs) | `bika-mini-box.webp` |

### 2. Aneka Bolu (10 SKU)
| No | Nama Produk | Nama File Target (`public/images/products/...`) |
| :-: | :--- | :--- |
| 6 | Bolu Marmer (20 cm) | `bolu-marmer.webp` |
| 7 | Bolu Tape | `bolu-tape.webp` |
| 8 | Bolu Karamel (Sarang Semut) | `bolu-karamel.webp` |
| 9 | Bolu Gulung (5 Pilihan Rasa) | `bolu-gulung.webp` |
| 10 | Bolu Keju | `bolu-keju.webp` |
| 11 | Bolu 3 Rasa (Coklat, Keju, Kacang) | `bolu-3-rasa.webp` |
| 12 | Bolu Pandan | `bolu-pandan.webp` |
| 13 | Bolu Pisang | `bolu-pisang.webp` |
| 14 | Jadoel Cake / Bolu Jadoel | `bolu-jadoel.webp` |
| 15 | Bolu Ketan Hitam Kukus | `bolu-ketan-hitam.webp` |

### 3. Brownies & Lapis (4 SKU)
| No | Nama Produk | Nama File Target (`public/images/products/...`) |
| :-: | :--- | :--- |
| 16 | Brownies Almond | `brownies-almond.webp` |
| 17 | Brownies Keju | `brownies-keju.webp` |
| 18 | Lapis Surabaya Blueberry | `lapis-surabaya.webp` |
| 19 | Lapis Legit Wijsman (20×10 cm) | `lapis-legit-spesial.webp` |

### 4. Rolen & Roti (5 SKU)
| No | Nama Produk | Nama File Target (`public/images/products/...`) |
| :-: | :--- | :--- |
| 20 | Rolen Pisang / Pisang Coklat | `rolen-pisang.webp` |
| 21 | Rolen Tape | `rolen-tape.webp` |
| 22 | Aneka Roti Lembut Isi Premium | `roti-lembut.webp` |
| 23 | Kue Sus Vanilla | `kue-sus.webp` |
| 24 | Roti Sobek Lembut (Isi 9 Potong) | `roti-sobek-manis.webp` |

### 5. Hampers & Kue Kering (4 SKU)
| No | Nama Produk | Nama File Target (`public/images/products/...`) |
| :-: | :--- | :--- |
| 25 | Hampers Natal Premium | `hampers-natal.webp` |
| 26 | Kue Kering Nastar | `kue-nastar.webp` |
| 27 | Kue Kering Skippy | `kue-skippy.webp` |
| 28 | Kue Kering Kastengel Edam | `kue-kastengel.webp` |

---

## Prioritas Unggah Cepat Sebelum Presentasi Demo (Top 8 SKU)
Jika waktu persiapan singkat, cukup unggah 8 foto produk terlaris ini terlebih dahulu (otomatis mempercantik Hero, Katalog teratas, dan Mini-POS):
1. `bika-sedang.webp`
2. `bika-kecil.webp`
3. `bolu-marmer.webp`
4. `bolu-tape.webp`
5. `bolu-karamel.webp`
6. `brownies-almond.webp`
7. `rolen-pisang.webp`
8. `hampers-natal.webp`
