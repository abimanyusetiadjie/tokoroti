import { MARKETPLACE_ADMIN_FEE_RATE } from "@/data/bakery-info";
import { getOrderChannelLabel } from "@/lib/formatters";
import type {
  ChannelRevenueDatum,
  DashboardPeriod,
  OrderChannel,
  OrderLineItem,
  OrderRecord,
  PeriodMetrics,
  WarehouseItem,
} from "@/types";

export const CHANNEL_DISPLAY_ORDER: readonly OrderChannel[] = [
  "WALK_IN",
  "SHOPEE",
  "TOKOPEDIA",
  "GOFOOD",
  "DIRECT_WEB",
] as const;

export const PERIOD_LABELS: Record<DashboardPeriod, string> = {
  today: "Hari Ini",
  "7d": "7 Hari",
  "30d": "Bulan Ini",
};

const INITIAL_TODAY_ORDERS_DATA: OrderRecord[] = [
  {
    id: "ORD-2612-008",
    timestamp: "2026-12-19T10:15:00+07:00",
    timeLabel: "10:15 WIB",
    customerName: "Ibu Ratna Wijaya",
    channel: "TOKOPEDIA",
    items: [
      {
        productId: "bika-sedang",
        name: "Bika Ambon Medan Sedang (17×17 cm)",
        variantLabel: "Original (17×17 cm)",
        quantity: 2,
        unitPrice: 72000,
        stockItemId: "stock-bika-sedang",
      },
      {
        productId: "bolu-marmer",
        name: "Bolu Marmer (20 cm)",
        variantLabel: "Loyang 20 cm (Original Butter)",
        quantity: 1,
        unitPrice: 76000,
        stockItemId: "stock-bolu-marmer",
      },
    ],
    itemsSummary: "2x Bika Ambon Sedang, 1x Bolu Marmer",
    totalQty: 3,
    totalAmount: 220000,
    estimatedAdminSaved: 0,
    status: "DIPROSES",
  },
  {
    id: "ORD-2612-007",
    timestamp: "2026-12-19T09:50:00+07:00",
    timeLabel: "09:50 WIB",
    customerName: "Kak Nadia Putri",
    channel: "DIRECT_WEB",
    items: [
      {
        productId: "hampers-natal",
        name: "Hampers Natal Premium",
        variantLabel: "Paket A (Bika Ambon Sedang + Box Pita)",
        quantity: 1,
        unitPrice: 104000,
        stockItemId: "stock-hampers-natal",
      },
      {
        productId: "bika-sedang",
        name: "Bika Ambon Medan Sedang (17×17 cm)",
        variantLabel: "Original (17×17 cm)",
        quantity: 1,
        unitPrice: 72000,
        stockItemId: "stock-bika-sedang",
      },
    ],
    itemsSummary:
      "1x Hampers Natal Premium, 1x Bika Ambon Sedang (+Kartu Ucapan)",
    totalQty: 2,
    totalAmount: 179000,
    estimatedAdminSaved: Math.round(179000 * MARKETPLACE_ADMIN_FEE_RATE),
    status: "DIPROSES",
    deliveryMethod: "INSTANT",
    includeGreetingCard: true,
  },
  {
    id: "ORD-2612-006",
    timestamp: "2026-12-19T09:30:00+07:00",
    timeLabel: "09:30 WIB",
    customerName: "Bapak Hendra (Poris)",
    channel: "WALK_IN",
    items: [
      {
        productId: "bika-besar",
        name: "Bika Ambon Medan Besar (22×22 cm)",
        variantLabel: "Original (22×22 cm)",
        quantity: 1,
        unitPrice: 115000,
        stockItemId: "stock-bika-sedang",
      },
      {
        productId: "rolen-pisang",
        name: "Rolen Pisang / Pisang Coklat",
        variantLabel: "Pisang Coklat (Isi 6)",
        quantity: 2,
        unitPrice: 45000,
        stockItemId: "stock-bolu-karamel",
      },
    ],
    itemsSummary: "1x Bika Ambon Besar, 2x Rolen Pisang Coklat",
    totalQty: 3,
    totalAmount: 205000,
    estimatedAdminSaved: 0,
    status: "SELESAI",
    paymentMethod: "QRIS",
  },
  {
    id: "ORD-2612-005",
    timestamp: "2026-12-19T09:05:00+07:00",
    timeLabel: "09:05 WIB",
    customerName: "Kak Siska Anggraini",
    channel: "SHOPEE",
    items: [
      {
        productId: "bolu-tape",
        name: "Bolu Tape",
        variantLabel: "Tape Keju Parut",
        quantity: 2,
        unitPrice: 62000,
        stockItemId: "stock-bolu-marmer",
      },
      {
        productId: "brownies-almond",
        name: "Brownies Almond",
        variantLabel: "Panggang Fudgy (22×10 cm)",
        quantity: 1,
        unitPrice: 75000,
        stockItemId: "stock-brownies-almond",
      },
    ],
    itemsSummary: "2x Bolu Tape Keju, 1x Brownies Almond",
    totalQty: 3,
    totalAmount: 199000,
    estimatedAdminSaved: 0,
    status: "SELESAI",
  },
  {
    id: "ORD-2612-004",
    timestamp: "2026-12-19T08:40:00+07:00",
    timeLabel: "08:40 WIB",
    customerName: "Mas Fajar Pratama",
    channel: "GOFOOD",
    items: [
      {
        productId: "bika-kecil",
        name: "Bika Ambon Medan Kecil (15×10 cm)",
        variantLabel: "Original (15×10 cm)",
        quantity: 1,
        unitPrice: 38000,
        stockItemId: "stock-bika-sedang",
      },
      {
        productId: "bolu-karamel",
        name: "Bolu Karamel (Sarang Semut)",
        quantity: 1,
        unitPrice: 64000,
        stockItemId: "stock-bolu-karamel",
      },
    ],
    itemsSummary: "1x Bika Ambon Kecil, 1x Bolu Karamel",
    totalQty: 2,
    totalAmount: 102000,
    estimatedAdminSaved: 0,
    status: "SELESAI",
  },
  {
    id: "ORD-2612-003",
    timestamp: "2026-12-19T08:15:00+07:00",
    timeLabel: "08:15 WIB",
    customerName: "Ibu Dewi (Cipondoh)",
    channel: "WALK_IN",
    items: [
      {
        productId: "bolu-marmer",
        name: "Bolu Marmer (20 cm)",
        variantLabel: "Loyang 20 cm (Original Butter)",
        quantity: 2,
        unitPrice: 76000,
        stockItemId: "stock-bolu-marmer",
      },
      {
        productId: "bolu-pandan",
        name: "Bolu Pandan",
        variantLabel: "Pandan Original",
        quantity: 1,
        unitPrice: 58000,
        stockItemId: "stock-bolu-marmer",
      },
    ],
    itemsSummary: "2x Bolu Marmer, 1x Bolu Pandan",
    totalQty: 3,
    totalAmount: 210000,
    estimatedAdminSaved: 0,
    status: "SELESAI",
    paymentMethod: "TUNAI",
  },
  {
    id: "ORD-2612-002",
    timestamp: "2026-12-19T07:45:00+07:00",
    timeLabel: "07:45 WIB",
    customerName: "Bapak Yudi Santoso",
    channel: "TOKOPEDIA",
    items: [
      {
        productId: "hampers-natal",
        name: "Hampers Natal Premium",
        variantLabel: "Paket B (Bolu Marmer + 1 Toples Kue Kering)",
        quantity: 1,
        unitPrice: 178000,
        stockItemId: "stock-hampers-natal",
      },
      {
        productId: "kue-nastar",
        name: "Kue Kering Nastar",
        variantLabel: "Toples 500 gr (Wijsman)",
        quantity: 1,
        unitPrice: 115000,
        stockItemId: "stock-hampers-natal",
      },
    ],
    itemsSummary: "1x Hampers Natal Paket B, 1x Kue Kering Nastar",
    totalQty: 2,
    totalAmount: 293000,
    estimatedAdminSaved: 0,
    status: "SELESAI",
  },
  {
    id: "ORD-2612-001",
    timestamp: "2026-12-19T07:20:00+07:00",
    timeLabel: "07:20 WIB",
    customerName: "Ibu Linda (Banjar Wijaya)",
    channel: "DIRECT_WEB",
    items: [
      {
        productId: "bika-sedang",
        name: "Bika Ambon Medan Sedang (17×17 cm)",
        variantLabel: "Original (17×17 cm)",
        quantity: 3,
        unitPrice: 72000,
        stockItemId: "stock-bika-sedang",
      },
    ],
    itemsSummary: "3x Bika Ambon Medan Sedang",
    totalQty: 3,
    totalAmount: 216000,
    estimatedAdminSaved: Math.round(216000 * MARKETPLACE_ADMIN_FEE_RATE),
    status: "SELESAI",
    deliveryMethod: "PICKUP",
    includeGreetingCard: false,
  },
];

const INITIAL_WAREHOUSE_STOCK_DATA: WarehouseItem[] = [
  // Kue Jadi (5 item)
  {
    id: "stock-bika-sedang",
    name: "Bika Ambon Sedang (17×17 cm)",
    type: "KUE_JADI",
    currentStock: 18,
    minThreshold: 10,
    unit: "kotak",
    restockStep: 12,
    lastUpdated: "07:00 WIB",
  },
  {
    id: "stock-bolu-marmer",
    name: "Bolu Marmer (20 cm)",
    type: "KUE_JADI",
    currentStock: 8,
    minThreshold: 10,
    unit: "loyang",
    restockStep: 10,
    lastUpdated: "08:15 WIB",
  },
  {
    id: "stock-bolu-karamel",
    name: "Bolu Karamel (Sarang Semut)",
    type: "KUE_JADI",
    currentStock: 14,
    minThreshold: 8,
    unit: "loyang",
    restockStep: 8,
    lastUpdated: "07:30 WIB",
  },
  {
    id: "stock-brownies-almond",
    name: "Brownies Almond",
    type: "KUE_JADI",
    currentStock: 4,
    minThreshold: 8,
    unit: "kotak",
    restockStep: 10,
    lastUpdated: "09:05 WIB",
  },
  {
    id: "stock-hampers-natal",
    name: "Box Hampers Natal",
    type: "KUE_JADI",
    currentStock: 5,
    minThreshold: 10,
    unit: "box",
    restockStep: 10,
    lastUpdated: "09:50 WIB",
  },

  // Bahan Baku (4 item)
  {
    id: "stock-telur",
    name: "Telur Ayam Negeri",
    type: "BAHAN_BAKU",
    currentStock: 26,
    minThreshold: 15,
    unit: "kg",
    restockStep: 15,
    lastUpdated: "06:30 WIB",
  },
  {
    id: "stock-mentega",
    name: "Mentega Wijsman / Premium",
    type: "BAHAN_BAKU",
    currentStock: 5,
    minThreshold: 8,
    unit: "kg",
    restockStep: 6,
    lastUpdated: "06:45 WIB",
  },
  {
    id: "stock-tepung",
    name: "Tepung Terigu Protein Sedang",
    type: "BAHAN_BAKU",
    currentStock: 35,
    minThreshold: 20,
    unit: "kg",
    restockStep: 25,
    lastUpdated: "06:30 WIB",
  },
  {
    id: "stock-gula-aren",
    name: "Gula Aren Asli",
    type: "BAHAN_BAKU",
    currentStock: 3,
    minThreshold: 8,
    unit: "kg",
    restockStep: 10,
    lastUpdated: "07:10 WIB",
  },
];

export interface CsvImportOrderBlueprint {
  codeSuffix: string;
  customerName: string;
  channel: Extract<OrderChannel, "SHOPEE" | "TOKOPEDIA">;
  items: OrderLineItem[];
  itemsSummary: string;
}

export const CSV_IMPORT_BATCH_TEMPLATE: readonly CsvImportOrderBlueprint[] = [
  {
    codeSuffix: "SHP-01",
    customerName: "Rina Oktaviani (Shopee)",
    channel: "SHOPEE",
    items: [
      {
        productId: "bika-sedang",
        name: "Bika Ambon Medan Sedang (17×17 cm)",
        variantLabel: "Original (17×17 cm)",
        quantity: 2,
        unitPrice: 72000,
        stockItemId: "stock-bika-sedang",
      },
      {
        productId: "bolu-marmer",
        name: "Bolu Marmer (20 cm)",
        variantLabel: "Loyang 20 cm (Original Butter)",
        quantity: 1,
        unitPrice: 76000,
        stockItemId: "stock-bolu-marmer",
      },
    ],
    itemsSummary: "2x Bika Ambon Sedang, 1x Bolu Marmer",
  },
  {
    codeSuffix: "TKP-02",
    customerName: "Daniel Kurniawan (Tokopedia)",
    channel: "TOKOPEDIA",
    items: [
      {
        productId: "brownies-almond",
        name: "Brownies Almond",
        variantLabel: "Panggang Fudgy (22×10 cm)",
        quantity: 2,
        unitPrice: 75000,
        stockItemId: "stock-brownies-almond",
      },
      {
        productId: "hampers-natal",
        name: "Hampers Natal Premium",
        variantLabel: "Paket A (Bika Ambon Sedang + Box Pita)",
        quantity: 1,
        unitPrice: 104000,
        stockItemId: "stock-hampers-natal",
      },
    ],
    itemsSummary: "2x Brownies Almond, 1x Hampers Natal Premium",
  },
  {
    codeSuffix: "SHP-03",
    customerName: "Maya Lestari (Shopee)",
    channel: "SHOPEE",
    items: [
      {
        productId: "bika-kecil",
        name: "Bika Ambon Medan Kecil (15×10 cm)",
        variantLabel: "Pandan Wangi (15×10 cm)",
        quantity: 2,
        unitPrice: 40000,
        stockItemId: "stock-bika-sedang",
      },
      {
        productId: "bolu-karamel",
        name: "Bolu Karamel (Sarang Semut)",
        quantity: 2,
        unitPrice: 64000,
        stockItemId: "stock-bolu-karamel",
      },
    ],
    itemsSummary: "2x Bika Ambon Kecil Pandan, 2x Bolu Karamel",
  },
] as const;

interface HistoricalChannelBaseline {
  revenue: number;
  orderCount: number;
  itemsSold: number;
}

interface HistoricalPeriodBaseline {
  channels: Record<OrderChannel, HistoricalChannelBaseline>;
  topProductName: string;
  topProductSold: number;
}

/**
 * Historical totals for prior completed days (6 prior days for `7d`, 29 prior days for `30d`).
 * Live `orders` from today are added on top so every transaction on `/` or `/demo-owner`
 * updates all three dashboard periods consistently.
 */
export const HISTORICAL_PRIOR_PERIODS: Record<
  Exclude<DashboardPeriod, "today">,
  HistoricalPeriodBaseline
> = {
  "7d": {
    channels: {
      WALK_IN: { revenue: 4680000, orderCount: 31, itemsSold: 74 },
      SHOPEE: { revenue: 3120000, orderCount: 22, itemsSold: 49 },
      TOKOPEDIA: { revenue: 3940000, orderCount: 26, itemsSold: 61 },
      GOFOOD: { revenue: 1860000, orderCount: 19, itemsSold: 34 },
      DIRECT_WEB: { revenue: 2840000, orderCount: 16, itemsSold: 43 },
    },
    topProductName: "Bika Ambon Medan Sedang",
    topProductSold: 86,
  },
  "30d": {
    channels: {
      WALK_IN: { revenue: 21450000, orderCount: 144, itemsSold: 342 },
      SHOPEE: { revenue: 14820000, orderCount: 105, itemsSold: 228 },
      TOKOPEDIA: { revenue: 18960000, orderCount: 126, itemsSold: 289 },
      GOFOOD: { revenue: 8420000, orderCount: 88, itemsSold: 154 },
      DIRECT_WEB: { revenue: 13650000, orderCount: 78, itemsSold: 204 },
    },
    topProductName: "Bika Ambon Medan Sedang",
    topProductSold: 394,
  },
};

export function createInitialOrders(): OrderRecord[] {
  return INITIAL_TODAY_ORDERS_DATA.map((order) => ({
    ...order,
    items: order.items.map((item) => ({ ...item })),
  }));
}

export function createInitialWarehouseStock(): WarehouseItem[] {
  return INITIAL_WAREHOUSE_STOCK_DATA.map((item) => ({ ...item }));
}

export function computePeriodMetrics(
  period: DashboardPeriod,
  todayOrders: OrderRecord[]
): PeriodMetrics {
  const channelTotals: Record<OrderChannel, HistoricalChannelBaseline> = {
    WALK_IN: { revenue: 0, orderCount: 0, itemsSold: 0 },
    SHOPEE: { revenue: 0, orderCount: 0, itemsSold: 0 },
    TOKOPEDIA: { revenue: 0, orderCount: 0, itemsSold: 0 },
    GOFOOD: { revenue: 0, orderCount: 0, itemsSold: 0 },
    DIRECT_WEB: { revenue: 0, orderCount: 0, itemsSold: 0 },
  };

  let directWebAdminSaved = 0;

  if (period !== "today") {
    const baseline = HISTORICAL_PRIOR_PERIODS[period];
    for (const channel of CHANNEL_DISPLAY_ORDER) {
      channelTotals[channel] = { ...baseline.channels[channel] };
    }
    directWebAdminSaved += Math.round(
      baseline.channels.DIRECT_WEB.revenue * MARKETPLACE_ADMIN_FEE_RATE
    );
  }

  const todayProductCounts = new Map<string, { name: string; qty: number }>();

  for (const order of todayOrders) {
    const bucket = channelTotals[order.channel];
    bucket.revenue += order.totalAmount;
    bucket.orderCount += 1;
    bucket.itemsSold += order.totalQty;

    if (order.channel === "DIRECT_WEB") {
      directWebAdminSaved += order.estimatedAdminSaved;
    }

    for (const line of order.items) {
      const existing = todayProductCounts.get(line.productId);
      if (existing) {
        existing.qty += line.quantity;
      } else {
        todayProductCounts.set(line.productId, {
          name: line.name.replace(/\s*\([^)]*\)\s*/g, "").trim(),
          qty: line.quantity,
        });
      }
    }
  }

  const revenueByChannel: ChannelRevenueDatum[] = CHANNEL_DISPLAY_ORDER.map(
    (channel) => ({
      channel,
      label: getOrderChannelLabel(channel),
      revenue: channelTotals[channel].revenue,
      orderCount: channelTotals[channel].orderCount,
      itemsSold: channelTotals[channel].itemsSold,
    })
  );

  const totalRevenue = revenueByChannel.reduce(
    (sum, item) => sum + item.revenue,
    0
  );
  const totalItemsSold = revenueByChannel.reduce(
    (sum, item) => sum + item.itemsSold,
    0
  );
  const totalOrders = revenueByChannel.reduce(
    (sum, item) => sum + item.orderCount,
    0
  );

  let topProductName = "Bika Ambon Medan Sedang";
  let topProductSold = 0;

  if (period === "today") {
    for (const entry of todayProductCounts.values()) {
      if (entry.qty > topProductSold) {
        topProductName = entry.name;
        topProductSold = entry.qty;
      }
    }
  } else {
    const baseline = HISTORICAL_PRIOR_PERIODS[period];
    const todayBikaQty = todayProductCounts.get("bika-sedang")?.qty ?? 0;
    topProductName = baseline.topProductName;
    topProductSold = baseline.topProductSold + todayBikaQty;
  }

  return {
    period,
    label: PERIOD_LABELS[period],
    totalRevenue,
    totalItemsSold,
    totalOrders,
    directWebAdminSaved,
    topProductName,
    topProductSold,
    revenueByChannel,
  };
}
