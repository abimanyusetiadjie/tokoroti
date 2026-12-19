import { GREETING_CARD_PRICE } from "@/data/bakery-info";
import type {
  CartItem,
  DeliveryMethod,
  OrderChannel,
  PaymentMethod,
  StockStatus,
} from "@/types";

const ID_NUMBER_FORMATTER = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0,
});

const INDONESIAN_DAYS = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
] as const;

const INDONESIAN_MONTHS_LONG = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

const INDONESIAN_MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

export function formatIDR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  const prefix = safeAmount < 0 ? "-Rp" : "Rp";
  return `${prefix}${ID_NUMBER_FORMATTER.format(Math.abs(safeAmount))}`;
}

export function getMarketplaceSavings(
  directPrice: number,
  marketplacePrice?: number
): number {
  if (!marketplacePrice || marketplacePrice <= directPrice) {
    return 0;
  }
  return marketplacePrice - directPrice;
}

export function formatDateID(
  dateInput: string | Date,
  style: "long" | "short" = "long"
): string {
  let year: number;
  let monthIndex: number;
  let day: number;
  let dayOfWeek: number;

  if (typeof dateInput === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    const [y, m, d] = dateInput.split("-").map(Number);
    year = y;
    monthIndex = m - 1;
    day = d;
    dayOfWeek = new Date(Date.UTC(year, monthIndex, day)).getUTCDay();
  } else {
    const parsed = dateInput instanceof Date ? dateInput : new Date(dateInput);
    if (Number.isNaN(parsed.getTime())) {
      return typeof dateInput === "string" ? dateInput : "-";
    }
    year = parsed.getFullYear();
    monthIndex = parsed.getMonth();
    day = parsed.getDate();
    dayOfWeek = parsed.getDay();
  }

  if (style === "short") {
    return `${day} ${INDONESIAN_MONTHS_SHORT[monthIndex]} ${year}`;
  }

  return `${INDONESIAN_DAYS[dayOfWeek]}, ${day} ${INDONESIAN_MONTHS_LONG[monthIndex]} ${year}`;
}

export function formatTimeWIB(dateInput?: string | Date): string {
  const date =
    dateInput === undefined
      ? new Date()
      : dateInput instanceof Date
        ? dateInput
        : new Date(dateInput);

  if (Number.isNaN(date.getTime())) {
    return "Baru saja";
  }

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes} WIB`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getStockStatus(
  currentStock: number,
  minThreshold: number
): StockStatus {
  if (currentStock <= Math.ceil(minThreshold / 2)) {
    return "KRITIS";
  }
  if (currentStock <= minThreshold) {
    return "MENIPIS";
  }
  return "AMAN";
}

export const ORDER_CHANNEL_LABELS: Record<OrderChannel, string> = {
  WALK_IN: "Kasir Toko",
  SHOPEE: "Shopee",
  TOKOPEDIA: "Tokopedia",
  GOFOOD: "GoFood",
  DIRECT_WEB: "Direct Web",
};

export function getOrderChannelLabel(channel: OrderChannel): string {
  return ORDER_CHANNEL_LABELS[channel];
}

export const DELIVERY_METHOD_LABELS: Record<DeliveryMethod, string> = {
  PICKUP: "Ambil di Toko (Pickup)",
  INSTANT: "Kurir Instan",
  SAMEDAY: "Kurir Sameday",
  REGULER: "Reguler (Senin–Sabtu)",
};

export function getDeliveryMethodLabel(method: DeliveryMethod): string {
  return DELIVERY_METHOD_LABELS[method];
}

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  TUNAI: "Tunai",
  QRIS: "QRIS",
  TRANSFER: "Transfer Bank",
};

export function getPaymentMethodLabel(method: PaymentMethod): string {
  return PAYMENT_METHOD_LABELS[method];
}

export interface CartTotals {
  subtotal: number;
  greetingCardFee: number;
  totalAmount: number;
  totalQty: number;
  marketplaceTotal: number;
  totalSavings: number;
}

export function calculateCartTotals(
  items: CartItem[],
  includeGreetingCard: boolean
): CartTotals {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  const marketplaceTotal = items.reduce(
    (sum, item) =>
      sum + (item.marketplaceUnitPrice ?? item.unitPrice) * item.quantity,
    0
  );
  const greetingCardFee =
    includeGreetingCard && items.length > 0 ? GREETING_CARD_PRICE : 0;
  const totalAmount = subtotal + greetingCardFee;
  const totalSavings = Math.max(0, marketplaceTotal - subtotal);

  return {
    subtotal,
    greetingCardFee,
    totalAmount,
    totalQty,
    marketplaceTotal,
    totalSavings,
  };
}
