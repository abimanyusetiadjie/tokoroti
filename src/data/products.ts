import type { Product, ProductCategoryMeta } from "@/types";

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    id: "bika-ambon",
    label: "Bika Ambon",
    shortLabel: "Bika Ambon",
    description:
      "Bika Ambon Medan bersarang rapi, kenyal lembut, dan wangi daun jeruk & serai khas resep 2015.",
  },
  {
    id: "aneka-bolu",
    label: "Aneka Bolu",
    shortLabel: "Aneka Bolu",
    description:
      "Bolu rumahan lembut tanpa pengawet dengan mentega pilihan, cocok untuk suguhan keluarga & arisan.",
  },
  {
    id: "brownies-lapis",
    label: "Brownies & Lapis",
    shortLabel: "Brownies & Lapis",
    description:
      "Brownies coklat pekat dan lapis lembut premium dengan aroma mentega yang menggoda.",
  },
  {
    id: "rolen-roti",
    label: "Rolen & Roti",
    shortLabel: "Rolen & Roti",
    description:
      "Rolen renyah isi pisang & tape, roti empuk isi premium, dan kue sus vla rumahan.",
  },
  {
    id: "hampers-kue-kering",
    label: "Hampers & Kue Kering",
    shortLabel: "Hampers & Kue Kering",
    description:
      "Pilihan hantaran premium, hampers hari raya, dan kue kering klasik bertabur mentega Wijsman.",
  },
];

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. BIKA AMBON (5 SKU)
  // =========================================================================
  {
    id: "bika-sedang",
    slug: "bika-ambon-medan-sedang",
    name: "Bika Ambon Medan Sedang (17×17 cm)",
    category: "bika-ambon",
    shortDescription:
      "Ikon Jenju Bakery dengan sarang lebah cantik, tekstur kenyal lembut, dan aroma serai daun jeruk yang harum.",
    sizeInfo: "Ukuran 17×17 cm · ±16 potong",
    image: "/images/products/bika-sedang.webp",
    placeholder: {
      from: "#F5E5C8",
      to: "#E4C490",
      accent: "#A85A2A",
      icon: "cake",
    },
    badges: ["Best Seller"],
    directPrice: 72000,
    marketplacePrice: 80000,
    variants: [
      {
        id: "original-17",
        label: "Original (17×17 cm)",
        directPrice: 72000,
        marketplacePrice: 80000,
      },
      {
        id: "pandan-17",
        label: "Pandan Wangi (17×17 cm)",
        directPrice: 75000,
        marketplacePrice: 83000,
      },
    ],
    stockItemId: "stock-bika-sedang",
    isAvailable: true,
  },
  {
    id: "bika-kecil",
    slug: "bika-ambon-medan-kecil",
    name: "Bika Ambon Medan Kecil (15×10 cm)",
    category: "bika-ambon",
    shortDescription:
      "Porsi pas untuk teman minum teh sore di rumah atau oleh-oleh praktis khas Tangerang.",
    sizeInfo: "Ukuran 15×10 cm · ±8 potong",
    image: "/images/products/bika-kecil.webp",
    placeholder: {
      from: "#F4E4C6",
      to: "#E5C99A",
      accent: "#A85A2A",
      icon: "cake",
    },
    badges: ["Favorit"],
    directPrice: 38000,
    marketplacePrice: 44000,
    variants: [
      {
        id: "original-15x10",
        label: "Original (15×10 cm)",
        directPrice: 38000,
        marketplacePrice: 44000,
      },
      {
        id: "pandan-15x10",
        label: "Pandan Wangi (15×10 cm)",
        directPrice: 40000,
        marketplacePrice: 46000,
      },
    ],
    stockItemId: "stock-bika-sedang",
    isAvailable: true,
  },
  {
    id: "bika-besar",
    slug: "bika-ambon-medan-besar",
    name: "Bika Ambon Medan Besar (22×22 cm)",
    category: "bika-ambon",
    shortDescription:
      "Loyang jumbo penuh untuk acara keluarga besar, arisan, atau hantaran spesial yang berkesan.",
    sizeInfo: "Ukuran 22×22 cm · ±25 potong",
    image: "/images/products/bika-besar.webp",
    placeholder: {
      from: "#F3DFBA",
      to: "#E0BC82",
      accent: "#8C471E",
      icon: "cake",
    },
    directPrice: 115000,
    marketplacePrice: 123000,
    variants: [
      {
        id: "original-22",
        label: "Original (22×22 cm)",
        directPrice: 115000,
        marketplacePrice: 123000,
      },
      {
        id: "pandan-22",
        label: "Pandan Wangi (22×22 cm)",
        directPrice: 120000,
        marketplacePrice: 128000,
      },
    ],
    stockItemId: "stock-bika-sedang",
    isAvailable: true,
  },
  {
    id: "bika-oval",
    slug: "bika-ambon-medan-oval",
    name: "Bika Ambon Medan Oval",
    category: "bika-ambon",
    shortDescription:
      "Potongan personal sekali lahap yang sering dipesan untuk isian snack box kantor dan pengajian.",
    sizeInfo: "Satuan oval · cocok untuk snack box",
    image: "/images/products/bika-oval.webp",
    placeholder: {
      from: "#F6EAD4",
      to: "#E8D0A8",
      accent: "#A85A2A",
      icon: "cake",
    },
    directPrice: 10000,
    marketplacePrice: 12000,
    stockItemId: "stock-bika-sedang",
    isAvailable: true,
  },
  {
    id: "bika-mini-box",
    slug: "bika-ambon-mini-box",
    name: "Bika Ambon Mini Box (Isi 6 Pcs)",
    category: "bika-ambon",
    shortDescription:
      "Enam potong Bika Ambon mini dalam kemasan rapi, praktis dibagikan tanpa perlu dipotong lagi.",
    sizeInfo: "1 box isi 6 pcs",
    image: "/images/products/bika-mini-box.webp",
    placeholder: {
      from: "#F5E7CE",
      to: "#E6C999",
      accent: "#A85A2A",
      icon: "cake",
    },
    badges: ["Favorit"],
    directPrice: 56000,
    marketplacePrice: 64000,
    variants: [
      {
        id: "mini-original",
        label: "Original (Isi 6 Pcs)",
        directPrice: 56000,
        marketplacePrice: 64000,
      },
      {
        id: "mini-mix",
        label: "Mix Original & Pandan (Isi 6 Pcs)",
        directPrice: 58000,
        marketplacePrice: 66000,
      },
    ],
    stockItemId: "stock-bika-sedang",
    isAvailable: true,
  },

  // =========================================================================
  // 2. ANEKA BOLU (10 SKU)
  // =========================================================================
  {
    id: "bolu-marmer",
    slug: "bolu-marmer-20cm",
    name: "Bolu Marmer (20 cm)",
    category: "aneka-bolu",
    shortDescription:
      "Bolu marmer klasik beraroma mentega premium dengan motif coklat lembut yang lumer di mulut.",
    sizeInfo: "Diameter 20 cm · tanpa pengawet",
    image: "/images/products/bolu-marmer.webp",
    placeholder: {
      from: "#F1E3D3",
      to: "#DEC4A9",
      accent: "#6E4325",
      icon: "loaf",
    },
    badges: ["Best Seller"],
    directPrice: 76000,
    marketplacePrice: 89000,
    variants: [
      {
        id: "marmer-20",
        label: "Loyang 20 cm (Original Butter)",
        directPrice: 76000,
        marketplacePrice: 89000,
      },
      {
        id: "marmer-22",
        label: "Loyang 22 cm (Jumbo)",
        directPrice: 98000,
        marketplacePrice: 110000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-tape",
    slug: "bolu-tape",
    name: "Bolu Tape",
    category: "aneka-bolu",
    shortDescription:
      "Manis legit dari tape singkong pilihan berpadu taburan keju parut gurih, empuk hingga keesokan hari.",
    sizeInfo: "Loyang 20 cm",
    image: "/images/products/bolu-tape.webp",
    placeholder: {
      from: "#F5EAD8",
      to: "#E4CFAF",
      accent: "#A85A2A",
      icon: "loaf",
    },
    badges: ["Best Seller"],
    directPrice: 62000,
    marketplacePrice: 76000,
    variants: [
      {
        id: "tape-keju",
        label: "Tape Keju Parut",
        directPrice: 62000,
        marketplacePrice: 76000,
      },
      {
        id: "tape-kismis-almond",
        label: "Tape Kismis Almond",
        directPrice: 68000,
        marketplacePrice: 80000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-karamel",
    slug: "bolu-karamel-sarang-semut",
    name: "Bolu Karamel (Sarang Semut)",
    category: "aneka-bolu",
    shortDescription:
      "Rongga sarang semut rapat dengan rasa karamel gula hangus yang wangi, legit, dan tidak enek.",
    sizeInfo: "Diameter 20 cm",
    image: "/images/products/bolu-karamel.webp",
    placeholder: {
      from: "#EBDAC8",
      to: "#D5B494",
      accent: "#7C3F1C",
      icon: "loaf",
    },
    badges: ["Favorit"],
    directPrice: 64000,
    marketplacePrice: 78000,
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },
  {
    id: "bolu-gulung",
    slug: "bolu-gulung-5-rasa",
    name: "Bolu Gulung (5 Pilihan Rasa)",
    category: "aneka-bolu",
    shortDescription:
      "Bolu gulung super lembut dengan olesan buttercream ringan dan selai melimpah pilihan keluarga.",
    sizeInfo: "Panjang 24 cm · 5 pilihan rasa",
    image: "/images/products/bolu-gulung.webp",
    placeholder: {
      from: "#F4E6D6",
      to: "#E6CCB2",
      accent: "#A85A2A",
      icon: "loaf",
    },
    directPrice: 73000,
    marketplacePrice: 85000,
    variants: [
      {
        id: "gulung-keju",
        label: "Keju Buttercream",
        directPrice: 73000,
        marketplacePrice: 85000,
      },
      {
        id: "gulung-coklat",
        label: "Coklat Meses",
        directPrice: 73000,
        marketplacePrice: 85000,
      },
      {
        id: "gulung-nanas",
        label: "Selai Nanas Homemade",
        directPrice: 73000,
        marketplacePrice: 85000,
      },
      {
        id: "gulung-blueberry",
        label: "Selai Blueberry",
        directPrice: 73000,
        marketplacePrice: 85000,
      },
      {
        id: "gulung-moka",
        label: "Moka Nougat Kacang",
        directPrice: 76000,
        marketplacePrice: 88000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-keju",
    slug: "bolu-keju",
    name: "Bolu Keju",
    category: "aneka-bolu",
    shortDescription:
      "Sponge bolu lembut dengan parutan keju cheddar berlimpah di dalam adonan dan permukaan kue.",
    sizeInfo: "Loyang 20 cm",
    image: "/images/products/bolu-keju.webp",
    placeholder: {
      from: "#F6ECD6",
      to: "#EAD5AC",
      accent: "#A85A2A",
      icon: "loaf",
    },
    directPrice: 80000,
    marketplacePrice: 96000,
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-3-rasa",
    slug: "bolu-3-rasa",
    name: "Bolu 3 Rasa (Coklat, Keju, Kacang)",
    category: "aneka-bolu",
    shortDescription:
      "Satu loyang dengan tiga topping favorit sekaligus — coklat meses, keju parut, dan nougat kacang renyah.",
    sizeInfo: "Loyang 20×20 cm",
    image: "/images/products/bolu-3-rasa.webp",
    placeholder: {
      from: "#F0E2D3",
      to: "#DFC5AA",
      accent: "#8C471E",
      icon: "loaf",
    },
    directPrice: 82000,
    marketplacePrice: 92000,
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-pandan",
    slug: "bolu-pandan",
    name: "Bolu Pandan",
    category: "aneka-bolu",
    shortDescription:
      "Aroma pandan suji alami yang menenangkan dengan tekstur ringan, halus, dan manis seimbang.",
    sizeInfo: "Diameter 20 cm",
    image: "/images/products/bolu-pandan.webp",
    placeholder: {
      from: "#E9EFE3",
      to: "#D0DFC4",
      accent: "#1F7A4C",
      icon: "loaf",
    },
    badges: ["Favorit"],
    directPrice: 58000,
    marketplacePrice: 74000,
    variants: [
      {
        id: "pandan-original",
        label: "Pandan Original",
        directPrice: 58000,
        marketplacePrice: 74000,
      },
      {
        id: "pandan-keju",
        label: "Pandan Topping Keju",
        directPrice: 66000,
        marketplacePrice: 80000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-pisang",
    slug: "bolu-pisang",
    name: "Bolu Pisang",
    category: "aneka-bolu",
    shortDescription:
      "Dibuat dari pisang matang manis alami sehingga lembap, harum, dan cocok untuk sarapan keluarga.",
    sizeInfo: "Loyang 20 cm",
    image: "/images/products/bolu-pisang.webp",
    placeholder: {
      from: "#F2E4CE",
      to: "#E0C59D",
      accent: "#8C471E",
      icon: "loaf",
    },
    directPrice: 64000,
    marketplacePrice: 74000,
    variants: [
      {
        id: "pisang-original",
        label: "Pisang Original",
        directPrice: 64000,
        marketplacePrice: 74000,
      },
      {
        id: "pisang-coklat-keju",
        label: "Pisang Coklat Keju",
        directPrice: 70000,
        marketplacePrice: 80000,
      },
    ],
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },
  {
    id: "bolu-jadoel",
    slug: "jadoel-cake-bolu-jadoel",
    name: "Jadoel Cake / Bolu Jadoel",
    category: "aneka-bolu",
    shortDescription:
      "Kue nostalgia berlapis krim moka ringan dengan taburan penuh meses coklat atau keju parut.",
    sizeInfo: "Diameter 20 cm · cocok untuk ulang tahun",
    image: "/images/products/bolu-jadoel.webp",
    placeholder: {
      from: "#F3E4D5",
      to: "#E2C6AB",
      accent: "#A85A2A",
      icon: "cake",
    },
    directPrice: 125000,
    marketplacePrice: 135000,
    variants: [
      {
        id: "jadoel-meses",
        label: "Meses Coklat Klasik (20 cm)",
        directPrice: 125000,
        marketplacePrice: 135000,
      },
      {
        id: "jadoel-keju",
        label: "Keju Parut Melimpah (20 cm)",
        directPrice: 125000,
        marketplacePrice: 135000,
      },
      {
        id: "jadoel-mix",
        label: "Mix Meses & Keju (20 cm)",
        directPrice: 130000,
        marketplacePrice: 142000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "bolu-ketan-hitam",
    slug: "bolu-ketan-hitam-kukus",
    name: "Bolu Ketan Hitam Kukus",
    category: "aneka-bolu",
    shortDescription:
      "Ketan hitam asli yang dikukus lembut dengan gurih santan, tidak seret dan pas di lidah.",
    sizeInfo: "Diameter 20 cm",
    image: "/images/products/bolu-ketan-hitam.webp",
    placeholder: {
      from: "#EAE2DB",
      to: "#D3C2B4",
      accent: "#4A372B",
      icon: "loaf",
    },
    directPrice: 66000,
    marketplacePrice: 76000,
    variants: [
      {
        id: "ketan-original",
        label: "Original (20 cm)",
        directPrice: 66000,
        marketplacePrice: 76000,
      },
      {
        id: "ketan-keju",
        label: "Topping Keju Lumer (20 cm)",
        directPrice: 74000,
        marketplacePrice: 84000,
      },
    ],
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },

  // =========================================================================
  // 3. BROWNIES & LAPIS (4 SKU)
  // =========================================================================
  {
    id: "brownies-almond",
    slug: "brownies-almond",
    name: "Brownies Almond",
    category: "brownies-lapis",
    shortDescription:
      "Coklat pekat dengan shiny crust dan taburan irisan kacang almond panggang yang renyah.",
    sizeInfo: "Ukuran 22×10 cm",
    image: "/images/products/brownies-almond.webp",
    placeholder: {
      from: "#E9DCD1",
      to: "#D0B7A2",
      accent: "#5C351E",
      icon: "brownie",
    },
    badges: ["Rekomendasi Owner"],
    directPrice: 75000,
    marketplacePrice: 83000,
    variants: [
      {
        id: "brownies-almond-panggang",
        label: "Panggang Fudgy (22×10 cm)",
        directPrice: 75000,
        marketplacePrice: 83000,
      },
      {
        id: "brownies-almond-kukus",
        label: "Kukus Lembut (22×10 cm)",
        directPrice: 75000,
        marketplacePrice: 83000,
      },
    ],
    stockItemId: "stock-brownies-almond",
    isAvailable: true,
  },
  {
    id: "brownies-keju",
    slug: "brownies-keju",
    name: "Brownies Keju",
    category: "brownies-lapis",
    shortDescription:
      "Perpaduan kaya coklat fudgy dengan gurih parutan keju panggang yang pas disantap hangat maupun dingin.",
    sizeInfo: "Ukuran 22×10 cm",
    image: "/images/products/brownies-keju.webp",
    placeholder: {
      from: "#ECE0D4",
      to: "#D8C0A8",
      accent: "#6E4325",
      icon: "brownie",
    },
    directPrice: 75000,
    marketplacePrice: 83000,
    stockItemId: "stock-brownies-almond",
    isAvailable: true,
  },
  {
    id: "lapis-surabaya",
    slug: "lapis-surabaya-blueberry",
    name: "Lapis Surabaya Blueberry",
    category: "brownies-lapis",
    shortDescription:
      "Tiga lapis kue kuning telur lembut dan lapisan coklat premium yang direkatkan selai blueberry segar.",
    sizeInfo: "Ukuran 20×10 cm",
    image: "/images/products/lapis-surabaya.webp",
    placeholder: {
      from: "#F4E5CE",
      to: "#E4C79E",
      accent: "#8C471E",
      icon: "brownie",
    },
    badges: ["Favorit"],
    directPrice: 94000,
    marketplacePrice: 104000,
    variants: [
      {
        id: "lapis-blueberry",
        label: "Selai Blueberry",
        directPrice: 94000,
        marketplacePrice: 104000,
      },
      {
        id: "lapis-strawberry",
        label: "Selai Strawberry",
        directPrice: 94000,
        marketplacePrice: 104000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },
  {
    id: "lapis-legit-spesial",
    slug: "lapis-legit-wijsman",
    name: "Lapis Legit Wijsman (20×10 cm)",
    category: "brownies-lapis",
    shortDescription:
      "Dipanggang lapis demi lapis dengan mentega Wijsman dan rempah spekoek harum untuk momen istimewa.",
    sizeInfo: "Ukuran 20×10 cm",
    image: "/images/products/lapis-legit-spesial.webp",
    placeholder: {
      from: "#F2E0C9",
      to: "#DFBF97",
      accent: "#8C471E",
      icon: "brownie",
    },
    badges: ["Favorit"],
    directPrice: 135000,
    marketplacePrice: 148000,
    variants: [
      {
        id: "legit-original",
        label: "Original Rempah",
        directPrice: 135000,
        marketplacePrice: 148000,
      },
      {
        id: "legit-prunes",
        label: "Prunes Spesial",
        directPrice: 148000,
        marketplacePrice: 160000,
      },
    ],
    stockItemId: "stock-bolu-marmer",
    isAvailable: true,
  },

  // =========================================================================
  // 4. ROLEN & ROTI (5 SKU)
  // =========================================================================
  {
    id: "rolen-pisang",
    slug: "rolen-pisang-coklat",
    name: "Rolen Pisang / Pisang Coklat",
    category: "rolen-roti",
    shortDescription:
      "Pastry lembut renyah berisi pisang raja manis legit dengan pilihan coklat lumer dan keju parut.",
    sizeInfo: "1 box isi 6 pcs",
    image: "/images/products/rolen-pisang.webp",
    placeholder: {
      from: "#F4E6D2",
      to: "#E5CBA4",
      accent: "#A85A2A",
      icon: "bread",
    },
    badges: ["Favorit"],
    directPrice: 45000,
    marketplacePrice: 55000,
    variants: [
      {
        id: "rolen-pisang-keju",
        label: "Pisang Keju (Isi 6)",
        directPrice: 45000,
        marketplacePrice: 55000,
      },
      {
        id: "rolen-pisang-coklat",
        label: "Pisang Coklat (Isi 6)",
        directPrice: 45000,
        marketplacePrice: 55000,
      },
      {
        id: "rolen-pisang-mix",
        label: "Pisang Coklat Keju (Isi 6)",
        directPrice: 48000,
        marketplacePrice: 58000,
      },
    ],
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },
  {
    id: "rolen-tape",
    slug: "rolen-tape",
    name: "Rolen Tape",
    category: "rolen-roti",
    shortDescription:
      "Isian tape manis lembut berpadu gurih keju yang dibalut kulit pastry panggang keemasan.",
    sizeInfo: "1 box isi 6 pcs",
    image: "/images/products/rolen-tape.webp",
    placeholder: {
      from: "#F5E9D6",
      to: "#E6CFAF",
      accent: "#A85A2A",
      icon: "bread",
    },
    directPrice: 48000,
    marketplacePrice: 55000,
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },
  {
    id: "roti-lembut",
    slug: "aneka-roti-lembut-isi-premium",
    name: "Aneka Roti Lembut Isi Premium",
    category: "rolen-roti",
    shortDescription:
      "Roti rumahan empuk seperti kapas dengan isian padat dan dipanggang fresh setiap pagi.",
    sizeInfo: "Satuan · tersedia paket snack box",
    image: "/images/products/roti-lembut.webp",
    placeholder: {
      from: "#F4E8D8",
      to: "#E6D0B5",
      accent: "#8C471E",
      icon: "bread",
    },
    directPrice: 11000,
    marketplacePrice: 12000,
    variants: [
      {
        id: "roti-coklat",
        label: "Isi Coklat Lumer",
        directPrice: 11000,
        marketplacePrice: 12000,
      },
      {
        id: "roti-keju",
        label: "Isi Keju Susu",
        directPrice: 11000,
        marketplacePrice: 12000,
      },
      {
        id: "roti-abon",
        label: "Abon Sapi Pedas Manis",
        directPrice: 12000,
        marketplacePrice: 13500,
      },
      {
        id: "roti-sosis",
        label: "Sosis Mayo Panggang",
        directPrice: 12000,
        marketplacePrice: 13500,
      },
    ],
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },
  {
    id: "kue-sus",
    slug: "kue-sus-vanilla",
    name: "Kue Sus Vanilla",
    category: "rolen-roti",
    shortDescription:
      "Kulit choux lembut berisi vla susu vanilla rumahan yang creamy, ringan, dan wangi rhum-free (halal).",
    sizeInfo: "Satuan · favorit snack box & arisan",
    image: "/images/products/kue-sus.webp",
    placeholder: {
      from: "#F7EFE0",
      to: "#EBD9B9",
      accent: "#A85A2A",
      icon: "bread",
    },
    directPrice: 6500,
    marketplacePrice: 8000,
    variants: [
      {
        id: "sus-vanilla",
        label: "Vla Vanilla Rumahan",
        directPrice: 6500,
        marketplacePrice: 8000,
      },
      {
        id: "sus-coklat",
        label: "Vla Coklat Susu",
        directPrice: 6500,
        marketplacePrice: 8000,
      },
    ],
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },
  {
    id: "roti-sobek-manis",
    slug: "roti-sobek-lembut-isi-9",
    name: "Roti Sobek Lembut (Isi 9 Potong)",
    category: "rolen-roti",
    shortDescription:
      "Roti sobek berserat halus yang harum mentega, cocok untuk bekal sekolah dan teman kopi pagi.",
    sizeInfo: "Loyang 20×20 cm · 9 potong",
    image: "/images/products/roti-sobek-manis.webp",
    placeholder: {
      from: "#F4E7D5",
      to: "#E4CCB0",
      accent: "#8C471E",
      icon: "bread",
    },
    directPrice: 42000,
    marketplacePrice: 50000,
    variants: [
      {
        id: "sobek-coklat-keju",
        label: "Coklat & Keju",
        directPrice: 42000,
        marketplacePrice: 50000,
      },
      {
        id: "sobek-moka",
        label: "Kopi Moka Mentega",
        directPrice: 42000,
        marketplacePrice: 50000,
      },
      {
        id: "sobek-mix-3",
        label: "Mix 3 Rasa (Coklat, Keju, Srikaya)",
        directPrice: 45000,
        marketplacePrice: 53000,
      },
    ],
    stockItemId: "stock-bolu-karamel",
    isAvailable: true,
  },

  // =========================================================================
  // 5. HAMPERS & KUE KERING (4 SKU)
  // =========================================================================
  {
    id: "hampers-natal",
    slug: "hampers-natal-premium",
    name: "Hampers Natal Premium",
    category: "hampers-kue-kering",
    shortDescription:
      "Kemasan box eksklusif berpita satin dan hang tag siap kirim untuk kerabat, kolega, dan klien.",
    sizeInfo: "Box hampers eksklusif + pita & tag",
    image: "/images/products/hampers-natal.webp",
    placeholder: {
      from: "#F5E9DF",
      to: "#E5C6B0",
      accent: "#A85A2A",
      icon: "gift",
    },
    badges: ["Hampers", "Best Seller"],
    directPrice: 104000,
    marketplacePrice: 122000,
    variants: [
      {
        id: "hampers-paket-a",
        label: "Paket A (Bika Ambon Sedang + Box Pita)",
        directPrice: 104000,
        marketplacePrice: 122000,
      },
      {
        id: "hampers-paket-b",
        label: "Paket B (Bolu Marmer + 1 Toples Kue Kering)",
        directPrice: 178000,
        marketplacePrice: 192000,
      },
    ],
    stockItemId: "stock-hampers-natal",
    isAvailable: true,
  },
  {
    id: "kue-nastar",
    slug: "kue-kering-nastar",
    name: "Kue Kering Nastar",
    category: "hampers-kue-kering",
    shortDescription:
      "Nastar lembut lumer berbahan mentega Wijsman dengan selai nanas madu buatan sendiri yang segar.",
    sizeInfo: "Toples 500 gr / 250 gr",
    image: "/images/products/kue-nastar.webp",
    placeholder: {
      from: "#F6EAD4",
      to: "#E8CCA0",
      accent: "#A85A2A",
      icon: "gift",
    },
    badges: ["Hampers", "Favorit"],
    directPrice: 115000,
    marketplacePrice: 127000,
    variants: [
      {
        id: "nastar-500",
        label: "Toples 500 gr (Wijsman)",
        directPrice: 115000,
        marketplacePrice: 127000,
      },
      {
        id: "nastar-250",
        label: "Toples 250 gr",
        directPrice: 62000,
        marketplacePrice: 70000,
      },
    ],
    stockItemId: "stock-hampers-natal",
    isAvailable: true,
  },
  {
    id: "kue-skippy",
    slug: "kue-kering-skippy",
    name: "Kue Kering Skippy",
    category: "hampers-kue-kering",
    shortDescription:
      "Kue kacang gurih manis beraroma selai kacang Skippy asli yang renyah dan bikin ketagihan.",
    sizeInfo: "Toples 500 gr",
    image: "/images/products/kue-skippy.webp",
    placeholder: {
      from: "#F2E4D1",
      to: "#E2C7A4",
      accent: "#8C471E",
      icon: "gift",
    },
    badges: ["Hampers"],
    directPrice: 82000,
    marketplacePrice: 90000,
    stockItemId: "stock-hampers-natal",
    isAvailable: true,
  },
  {
    id: "kue-kastengel",
    slug: "kue-kering-kastengel-edam",
    name: "Kue Kering Kastengel Edam",
    category: "hampers-kue-kering",
    shortDescription:
      "Kue keju renyah beraroma kuat dari campuran keju Edam dan cheddar panggang untuk pecinta gurih.",
    sizeInfo: "Toples 500 gr / 250 gr",
    image: "/images/products/kue-kastengel.webp",
    placeholder: {
      from: "#F5EBD7",
      to: "#E7D1A9",
      accent: "#A85A2A",
      icon: "gift",
    },
    badges: ["Hampers"],
    directPrice: 118000,
    marketplacePrice: 130000,
    variants: [
      {
        id: "kastengel-500",
        label: "Toples 500 gr (Keju Edam)",
        directPrice: 118000,
        marketplacePrice: 130000,
      },
      {
        id: "kastengel-250",
        label: "Toples 250 gr",
        directPrice: 64000,
        marketplacePrice: 72000,
      },
    ],
    stockItemId: "stock-hampers-natal",
    isAvailable: true,
  },
];

export const MINI_POS_PRODUCT_IDS: readonly string[] = [
  "bika-sedang",
  "bika-kecil",
  "bolu-marmer",
  "bolu-tape",
  "bolu-karamel",
  "brownies-almond",
  "rolen-pisang",
  "hampers-natal",
] as const;

export function getProductById(productId: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === productId);
}

export function getMiniPosProducts(): Product[] {
  return MINI_POS_PRODUCT_IDS.map((id) => getProductById(id)).filter(
    (product): product is Product => product !== undefined
  );
}
