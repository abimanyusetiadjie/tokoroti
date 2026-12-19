# Data Schema & State Specification — Jenju Bakery

Dokumen ini mendefinisikan seluruh tipe data TypeScript (`src/types/index.ts`), struktur data statis produk (`src/data/products.ts`), serta skema *shared state* Zustand (`src/store/useJenjuStore.ts`).

---

## 1. Core TypeScript Interfaces

```typescript
export type ProductCategory =
  | 'bika-ambon'
  | 'aneka-bolu'
  | 'brownies-lapis'
  | 'rolen-roti'
  | 'hampers-kue-kering';

export type OrderChannel =
  | 'DIRECT_WEB'
  | 'WALK_IN'
  | 'SHOPEE'
  | 'TOKOPEDIA'
  | 'GOFOOD';

export type DeliveryMethod =
  | 'PICKUP'
  | 'INSTANT'
  | 'SAMEDAY'
  | 'REGULER';

export type DashboardPeriod = 'today' | '7d' | '30d';

export type StockStatus = 'AMAN' | 'MENIPIS' | 'KRITIS';

export interface ProductVariant {
  id: string;
  label: string;           // contoh: "Original (17x17 cm)", "Pandan (17x17 cm)"
  directPrice: number;     // Harga pesan langsung via website/toko (IDR)
  marketplacePrice?: number; // Harga referensi Shopee/Tokped untuk perbandingan hemat
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  sizeInfo?: string;
  image: string;           // Path lokal /images/products/*.webp atau placeholder terstruktur
  badges?: ('Best Seller' | 'Favorit' | 'Hampers' | 'Rekomendasi Owner')[];
  directPrice: number;     // Harga mulai dari (IDR)
  marketplacePrice?: number;
  variants?: ProductVariant[];
  stockItemId?: string;    // Relasi ke WarehouseStockItem untuk pemotongan stok simulasi
  isAvailable: boolean;
}

export interface CartItem {
  cartKey: string;         // Kombinasi `${productId}__${variantId || 'default'}`
  productId: string;
  variantId?: string;
  name: string;
  variantLabel?: string;
  unitPrice: number;
  marketplaceUnitPrice?: number;
  quantity: number;
  image: string;
  stockItemId?: string;
}

export interface CheckoutForm {
  customerName: string;
  deliveryMethod: DeliveryMethod;
  deliveryDate: string;    // Format YYYY-MM-DD
  includeGreetingCard: boolean; // +Rp3.000
  greetingMessage: string;
  notes: string;
}

export interface SimulatedOrder {
  id: string;              // contoh: "ORD-2612-001"
  timestamp: string;       // ISO string atau label waktu "10:15 WIB"
  customerName: string;
  channel: OrderChannel;
  itemsSummary: string;    // contoh: "2x Bika Ambon Sedang, 1x Bolu Marmer"
  totalQty: number;
  totalAmount: number;     // IDR
  estimatedAdminSaved: number; // > 0 hanya untuk DIRECT_WEB (9% dari totalAmount)
  status: 'SELESAI' | 'DIPROSES' | 'BARU';
}

export interface WarehouseStockItem {
  id: string;
  name: string;
  type: 'KUE_JADI' | 'BAHAN_BAKU' | 'KEMASAN';
  currentStock: number;
  minThreshold: number;    // Jika <= minThreshold -> MENIPIS, jika <= minThreshold/2 -> KRITIS
  unit: string;            // "kotak", "loyang", "kg", "pcs"
  restockStep: number;     // Jumlah penambahan saat tombol + Restok diklik
  lastUpdated: string;
}
```

---

## 2. Katalog Produk Awal (`src/data/products.ts`)

Gunakan daftar produk faktual Jenju Bakery berikut (22–24 SKU utama yang mencakup seluruh lini produk aktif):

| ID | Nama Produk | Kategori | Harga Direct (Rp) | Harga Marketplace (Rp) | Badge |
| :--- | :--- | :--- | ---: | ---: | :--- |
| `bika-sedang` | Bika Ambon Medan Sedang (17×17 cm) | `bika-ambon` | 72.000 | 80.000 | `Best Seller` |
| `bika-kecil` | Bika Ambon Medan Kecil (15×10 cm) | `bika-ambon` | 38.000 | 44.000 | `Favorit` |
| `bika-besar` | Bika Ambon Medan Besar (22×22 cm) | `bika-ambon` | 115.000 | 123.000 | - |
| `bika-oval` | Bika Ambon Medan Oval | `bika-ambon` | 10.000 | 12.000 | - |
| `bolu-marmer` | Bolu Marmer (20 cm) | `aneka-bolu` | 76.000 | 89.000 | `Best Seller` |
| `bolu-tape` | Bolu Tape | `aneka-bolu` | 62.000 | 76.000 | `Best Seller` |
| `bolu-karamel` | Bolu Karamel (Sarang Semut) | `aneka-bolu` | 64.000 | 78.000 | `Favorit` |
| `bolu-gulung` | Bolu Gulung (5 Pilihan Rasa) | `aneka-bolu` | 73.000 | 85.000 | - |
| `bolu-keju` | Bolu Keju | `aneka-bolu` | 80.000 | 96.000 | - |
| `bolu-3-rasa` | Bolu 3 Rasa (Coklat, Keju, Kacang) | `aneka-bolu` | 82.000 | 92.000 | - |
| `bolu-pandan` | Bolu Pandan | `aneka-bolu` | 58.000 | 74.000 | `Favorit` |
| `bolu-pisang` | Bolu Pisang | `aneka-bolu` | 64.000 | 74.000 | - |
| `bolu-jadoel` | Jadoel Cake / Bolu Jadoel | `aneka-bolu` | 125.000 | 135.000 | - |
| `brownies-almond` | Brownies Almond | `brownies-lapis` | 75.000 | 83.000 | `Rekomendasi Owner` |
| `brownies-keju` | Brownies Keju | `brownies-lapis` | 75.000 | 83.000 | - |
| `lapis-surabaya` | Lapis Surabaya Blueberry | `brownies-lapis` | 94.000 | 104.000 | - |
| `rolen-pisang` | Rolen Pisang / Pisang Coklat | `rolen-roti` | 45.000 | 55.000 | `Favorit` |
| `rolen-tape` | Rolen Tape | `rolen-roti` | 48.000 | 55.000 | - |
| `roti-lembut` | Aneka Roti Lembut Isi Premium | `rolen-roti` | 11.000 | 12.000 | - |
| `kue-sus` | Kue Sus Vanilla | `rolen-roti` | 6.500 | 8.000 | - |
| `hampers-natal` | Hampers Natal Premium | `hampers-kue-kering` | 104.000 | 122.000 | `Hampers` |
| `kue-nastar` | Kue Kering Nastar | `hampers-kue-kering` | 115.000 | 127.000 | `Hampers` |
| `kue-skippy` | Kue Kering Skippy | `hampers-kue-kering` | 82.000 | 90.000 | `Hampers` |

*Catatan:* Kartu Ucapan (`+Rp3.000`) diimplementasikan sebagai *add-on checkbox* di dalam *Cart Drawer* agar pengalaman *upsell* lebih mulus.

---

## 3. Skema Shared Zustand Store (`src/store/useJenjuStore.ts`)

Store disimpan di `localStorage` dengan key `jenju-bakery-demo-v1`.

### State Properties
- `cart: CartItem[]` — Daftar item di keranjang belanja `/`.
- `orders: SimulatedOrder[]` — Daftar transaksi simulasi (diisi data awal realistis hari ini + bertambah dari checkout `/`, Import CSV, dan Mini-POS).
- `warehouseStock: WarehouseStockItem[]` — Daftar stok kue jadi, bahan baku, dan kemasan gudang.
- `hasImportedCsv: boolean` — Penanda agar simulasi impor CSV bisa dilakukan berulang dengan batch ID berbeda.

### Store Actions
- `addToCart(item: Omit<CartItem, 'quantity'>)`
- `updateCartQty(cartKey: string, delta: number)`
- `removeFromCart(cartKey: string)`
- `clearCart()`
- `recordDirectWebOrder(form: CheckoutForm)` — Membuat `SimulatedOrder` berkanal `DIRECT_WEB`, menghitung `estimatedAdminSaved` (9%), memotong `warehouseStock` sesuai `stockItemId`, lalu mengosongkan keranjang.
- `recordWalkInOrder(product: Product, qty: number)` — Dipakai oleh Mini-POS di `/demo-owner`.
- `simulateMarketplaceCsvImport()` — Menyuntikkan 3 pesanan baru (`SHOPEE` & `TOKOPEDIA`) dan memotong stok gudang terkait.
- `restockWarehouseItem(stockId: string)` — Menambah `currentStock` sebesar `restockStep` dan memperbarui `lastUpdated`.
- `resetDemoData()` — Mengembalikan `orders`, `warehouseStock`, dan `cart` ke *initial mock state*.

---

## 4. Kalkulasi Helper
- **Status Stok:**
  - `currentStock <= Math.ceil(minThreshold / 2)` → `KRITIS`
  - `currentStock <= minThreshold` → `MENIPIS`
  - selainnya → `AMAN`
- **Estimasi Hemat Biaya Admin:** `Math.round(amount * 0.09)` untuk setiap pesanan `DIRECT_WEB`.
- **Period Multiplier (`7d` dan `30d`):** Untuk tampilan `Hari Ini`, KPI dihitung langsung secara dinamis dari array `orders`. Untuk `7 Hari` dan `Bulan Ini`, KPI menggabungkan data historis statis (`mock-dashboard.ts`) ditambah delta transaksi baru dari `orders` hari ini agar angka tetap konsisten.