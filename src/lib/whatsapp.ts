import { BAKERY_INFO, GREETING_CARD_PRICE } from "@/data/bakery-info";
import {
  calculateCartTotals,
  formatDateID,
  formatIDR,
  getDeliveryMethodLabel,
} from "@/lib/formatters";
import type { CartItem, CheckoutForm } from "@/types";

const FALLBACK_DEMO_WA_NUMBER = "6281398589745";

function sanitizeWhatsAppNumber(raw: string | undefined): string {
  if (!raw) {
    return "";
  }
  return raw.replace(/\D/g, "");
}

/**
 * Formats an Indonesian E.164 WhatsApp number (e.g. "6281398589745")
 * into a clean local display string (e.g. "0813-9858-9745").
 */
export function formatWhatsAppDisplay(rawNumber: string): string {
  const digits = sanitizeWhatsAppNumber(rawNumber);
  const local = digits.startsWith("62") ? `0${digits.slice(2)}` : digits;
  if (local.length === 12) {
    return `${local.slice(0, 4)}-${local.slice(4, 8)}-${local.slice(8)}`;
  }
  if (local.length === 11) {
    return `${local.slice(0, 4)}-${local.slice(4, 7)}-${local.slice(7)}`;
  }
  return local;
}

export interface ActiveWhatsAppTarget {
  number: string;
  display: string;
  isDemo: boolean;
}

/**
 * Resolves the active WhatsApp target:
 * - While `NEXT_PUBLIC_DEMO_MODE` is not explicitly `"false"`, routes all WhatsApp
 *   buttons & checkout links to `NEXT_PUBLIC_DEMO_WA_NUMBER` (0813-9858-9745) for live pitching.
 * - When `NEXT_PUBLIC_DEMO_MODE="false"` (production launch), switches automatically
 *   to `NEXT_PUBLIC_STORE_WA_NUMBER` / `BAKERY_INFO.contact.publicWhatsAppNumber`.
 */
export function getActiveWhatsAppTarget(): ActiveWhatsAppTarget {
  const isProductionLive = process.env.NEXT_PUBLIC_DEMO_MODE === "false";

  if (isProductionLive) {
    const storeNumber =
      sanitizeWhatsAppNumber(process.env.NEXT_PUBLIC_STORE_WA_NUMBER) ||
      BAKERY_INFO.contact.publicWhatsAppNumber;

    return {
      number: storeNumber,
      display: formatWhatsAppDisplay(storeNumber),
      isDemo: false,
    };
  }

  const demoNumber =
    sanitizeWhatsAppNumber(process.env.NEXT_PUBLIC_DEMO_WA_NUMBER) ||
    FALLBACK_DEMO_WA_NUMBER;

  return {
    number: demoNumber,
    display: formatWhatsAppDisplay(demoNumber),
    isDemo: true,
  };
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  form: CheckoutForm
): string {
  const totals = calculateCartTotals(items, form.includeGreetingCard);
  const customerName = form.customerName.trim() || "Pelanggan Website";
  const deliveryLabel = getDeliveryMethodLabel(form.deliveryMethod);
  const formattedDate = form.deliveryDate
    ? formatDateID(form.deliveryDate, "long")
    : "Menyesuaikan ketersediaan";

  const itemLines = items.map((item, index) => {
    const variantSuffix = item.variantLabel ? ` (${item.variantLabel})` : "";
    const lineTotal = formatIDR(item.unitPrice * item.quantity);
    return `${index + 1}. ${item.name}${variantSuffix} × ${item.quantity} — ${lineTotal}`;
  });

  const lines: string[] = [
    `Halo ${BAKERY_INFO.brandName}! Saya ingin memesan kue via website:`,
    "",
    `*Nama Pemesan:* ${customerName}`,
    `*Metode Pengiriman:* ${deliveryLabel}`,
    `*Tanggal Kirim/Ambil:* ${formattedDate}`,
    "",
    "*Daftar Pesanan:*",
    ...itemLines,
    "",
    `Subtotal Kue (${totals.totalQty} item): ${formatIDR(totals.subtotal)}`,
  ];

  if (form.includeGreetingCard) {
    lines.push(`Kartu Ucapan: +${formatIDR(GREETING_CARD_PRICE)}`);
    if (form.greetingMessage.trim().length > 0) {
      lines.push(`Isi Kartu Ucapan: "${form.greetingMessage.trim()}"`);
    }
  }

  lines.push(`*Total Bayar: ${formatIDR(totals.totalAmount)}*`);

  if (totals.totalSavings > 0) {
    lines.push(
      `_(Hemat ${formatIDR(totals.totalSavings)} dibanding harga marketplace)_`
    );
  }

  if (form.notes.trim().length > 0) {
    lines.push("", `*Catatan Tambahan:* ${form.notes.trim()}`);
  }

  lines.push(
    "",
    "Mohon konfirmasi ketersediaan dan informasi pembayaran/ongkirnya ya Kak. Terima kasih!"
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(
  message: string,
  overrideNumber?: string
): string {
  const target = getActiveWhatsAppTarget();
  const resolvedNumber =
    sanitizeWhatsAppNumber(overrideNumber) || target.number;
  return `https://wa.me/${resolvedNumber}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppUrl(
  items: CartItem[],
  form: CheckoutForm
): string {
  const message = buildWhatsAppOrderMessage(items, form);
  return buildWhatsAppUrl(message);
}

export function buildBulkOrderInquiryUrl(
  topic = "Hampers / Pesanan Partai & Snack Box"
): string {
  const message = [
    `Halo ${BAKERY_INFO.brandName}!`,
    `Saya ingin konsultasi mengenai *${topic}* untuk acara kami.`,
    "Boleh info pilihan paket, minimal pemesanan, dan harga khususnya ya Kak? Terima kasih!",
  ].join("\n");

  return buildWhatsAppUrl(message);
}
