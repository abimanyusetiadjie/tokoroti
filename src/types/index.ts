export type ProductCategory =
  | "bika-ambon"
  | "aneka-bolu"
  | "brownies-lapis"
  | "rolen-roti"
  | "hampers-kue-kering";

export type ProductBadge =
  | "Best Seller"
  | "Favorit"
  | "Hampers"
  | "Rekomendasi Owner";

export type OrderChannel =
  | "DIRECT_WEB"
  | "WALK_IN"
  | "SHOPEE"
  | "TOKOPEDIA"
  | "GOFOOD";

export type DeliveryMethod = "PICKUP" | "INSTANT" | "SAMEDAY" | "REGULER";

export type PaymentMethod = "TUNAI" | "QRIS" | "TRANSFER";

export type DashboardPeriod = "today" | "7d" | "30d";

export type StockStatus = "AMAN" | "MENIPIS" | "KRITIS";

export type WarehouseItemType = "KUE_JADI" | "BAHAN_BAKU" | "KEMASAN";

export type OrderStatus = "SELESAI" | "DIPROSES" | "BARU";

export type ProductPlaceholderIcon =
  | "cake"
  | "loaf"
  | "brownie"
  | "bread"
  | "gift";

export interface ProductPlaceholderStyle {
  from: string;
  to: string;
  accent: string;
  icon: ProductPlaceholderIcon;
}

export interface ProductVariant {
  id: string;
  label: string;
  directPrice: number;
  marketplacePrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  sizeInfo?: string;
  image: string;
  placeholder: ProductPlaceholderStyle;
  badges?: ProductBadge[];
  directPrice: number;
  marketplacePrice?: number;
  variants?: ProductVariant[];
  stockItemId?: string;
  isAvailable: boolean;
}

export interface ProductCategoryMeta {
  id: ProductCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  variantId?: string;
  name: string;
  variantLabel?: string;
  unitPrice: number;
  marketplaceUnitPrice?: number;
  quantity: number;
  image: string;
  placeholder?: ProductPlaceholderStyle;
  stockItemId?: string;
}

export interface CheckoutForm {
  customerName: string;
  deliveryMethod: DeliveryMethod;
  deliveryDate: string;
  includeGreetingCard: boolean;
  greetingMessage: string;
  notes: string;
}

export type StorefrontOrderPayload = CheckoutForm;

export interface OrderLineItem {
  productId: string;
  name: string;
  variantLabel?: string;
  quantity: number;
  unitPrice: number;
  stockItemId?: string;
}

export interface OrderRecord {
  id: string;
  timestamp: string;
  timeLabel: string;
  customerName: string;
  channel: OrderChannel;
  items: OrderLineItem[];
  itemsSummary: string;
  totalQty: number;
  totalAmount: number;
  estimatedAdminSaved: number;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  deliveryMethod?: DeliveryMethod;
  includeGreetingCard?: boolean;
}

export type SimulatedOrder = OrderRecord;

export interface PosOrderItem {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  stockItemId?: string;
}

export interface WarehouseItem {
  id: string;
  name: string;
  type: WarehouseItemType;
  currentStock: number;
  minThreshold: number;
  unit: string;
  restockStep: number;
  lastUpdated: string;
}

export type WarehouseStockItem = WarehouseItem;

export interface ChannelRevenueDatum {
  channel: OrderChannel;
  label: string;
  revenue: number;
  orderCount: number;
  itemsSold: number;
}

export interface PeriodMetrics {
  period: DashboardPeriod;
  label: string;
  totalRevenue: number;
  totalItemsSold: number;
  totalOrders: number;
  directWebAdminSaved: number;
  topProductName: string;
  topProductSold: number;
  revenueByChannel: ChannelRevenueDatum[];
}

export interface TrustMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface DeliveryScheduleInfo {
  method: DeliveryMethod;
  label: string;
  availability: string;
  description: string;
}

export interface MediaCoverageInfo {
  publisher: string;
  year: number;
  title: string;
  summary: string;
  referenceUrl: string;
}

export interface BakeryInfo {
  brandName: string;
  formerName: string;
  foundedYear: number;
  tagline: string;
  address: {
    street: string;
    area: string;
    city: string;
    full: string;
    googleMapsUrl: string;
  };
  operatingHours: {
    weekdayLabel: string;
    weekdayHours: string;
    holidayLabel: string;
    holidayHours: string;
  };
  contact: {
    publicWhatsAppDisplay: string;
    publicWhatsAppNumber: string;
    instagramHandle: string;
    instagramUrl: string;
    linktreeUrl: string;
  };
  marketplaceLinks: {
    tokopediaUrl: string;
    shopeeUrl: string;
    gofoodUrl: string;
    grabfoodUrl: string;
    shopeefoodUrl: string;
  };
  trustMetrics: TrustMetric[];
  deliverySchedules: DeliveryScheduleInfo[];
  mediaCoverage: MediaCoverageInfo[];
  pricingNote: {
    greetingCardPrice: number;
    marketplaceAdminFeeRate: number;
    savingsRangeLabel: string;
  };
}
