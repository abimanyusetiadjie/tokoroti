"use client";

import * as React from "react";
import Link from "next/link";
import {
  BadgePercent,
  CheckCircle2,
  Gift,
  LayoutDashboard,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";

import { GREETING_CARD_PRICE } from "@/data/bakery-info";
import {
  calculateCartTotals,
  formatIDR,
  getTodayIsoDate,
} from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type {
  CheckoutForm,
  DeliveryMethod,
  ProductPlaceholderStyle,
} from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

const DEFAULT_ITEM_PLACEHOLDER: ProductPlaceholderStyle = {
  from: "#EFE5D8",
  to: "#E5D3BE",
  accent: "#A85A2A",
  icon: "cake",
};

interface DeliveryOption {
  value: DeliveryMethod;
  label: string;
  hint: string;
}

const DELIVERY_OPTIONS: readonly DeliveryOption[] = [
  {
    value: "PICKUP",
    label: "Ambil di Toko (Poris Gaga)",
    hint: "Ambil langsung hangat di Taman Poris Gaga (bebas ongkir).",
  },
  {
    value: "INSTANT",
    label: "Kurir Instan",
    hint: "Tersedia setiap hari (termasuk Minggu), tiba 1–2 jam.",
  },
  {
    value: "SAMEDAY",
    label: "Sameday",
    hint: "Tersedia setiap hari untuk pesanan sebelum 14.00 WIB.",
  },
  {
    value: "REGULER",
    label: "Reguler",
    hint: "Pengiriman Senin–Sabtu (khusus kue kering & bolu tertentu).",
  },
] as const;

interface SubmittedOrderConfirmation {
  orderId: string;
  customerName: string;
  totalQty: number;
  totalAmount: number;
  waUrl: string;
}

interface CartDrawerFormBodyProps {
  availableImageMap: Record<string, boolean>;
  onCheckoutSuccess: (confirmation: SubmittedOrderConfirmation) => void;
  onBrowseCatalog: () => void;
}

function CartDrawerFormBody({
  availableImageMap,
  onCheckoutSuccess,
  onBrowseCatalog,
}: CartDrawerFormBodyProps) {
  const cart = useJenjuStore((state) => state.cart);
  const updateQuantity = useJenjuStore((state) => state.updateQuantity);
  const removeFromCart = useJenjuStore((state) => state.removeFromCart);
  const submitStorefrontOrder = useJenjuStore(
    (state) => state.submitStorefrontOrder
  );

  const [todayIso] = React.useState<string>(() => getTodayIsoDate());
  const [customerName, setCustomerName] = React.useState<string>("");
  const [nameError, setNameError] = React.useState<string>("");
  const [deliveryMethod, setDeliveryMethod] =
    React.useState<DeliveryMethod>("PICKUP");
  const [deliveryDate, setDeliveryDate] = React.useState<string>(() =>
    getTodayIsoDate()
  );
  const [includeGreetingCard, setIncludeGreetingCard] =
    React.useState<boolean>(false);
  const [greetingMessage, setGreetingMessage] = React.useState<string>("");
  const [notes, setNotes] = React.useState<string>("");

  const nameInputRef = React.useRef<HTMLInputElement | null>(null);

  const totals = calculateCartTotals(cart, includeGreetingCard);
  const activeDeliveryOption =
    DELIVERY_OPTIONS.find((opt) => opt.value === deliveryMethod) ??
    DELIVERY_OPTIONS[0];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (cart.length === 0) {
      return;
    }

    const trimmedName = customerName.trim();
    if (trimmedName.length === 0) {
      setNameError("Mohon isi nama pemesan terlebih dahulu.");
      nameInputRef.current?.focus();
      return;
    }

    const formPayload: CheckoutForm = {
      customerName: trimmedName,
      deliveryMethod,
      deliveryDate: deliveryDate || todayIso,
      includeGreetingCard,
      greetingMessage: greetingMessage.trim(),
      notes: notes.trim(),
    };

    const waUrl = buildOrderWhatsAppUrl(cart, formPayload);
    const createdOrder = submitStorefrontOrder(formPayload);

    if (!createdOrder) {
      return;
    }

    onCheckoutSuccess({
      orderId: createdOrder.id,
      customerName: createdOrder.customerName,
      totalQty: createdOrder.totalQty,
      totalAmount: createdOrder.totalAmount,
      waUrl,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
          <ShoppingBag className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
          Keranjang Masih Kosong
        </h3>
        <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
          Pilih Bika Ambon Medan, Bolu Marmer, atau hampers favorit Anda untuk
          pesan langsung lebih hemat.
        </p>
        <Button
          variant="default"
          size="default"
          onClick={onBrowseCatalog}
          className="mt-6"
        >
          Lihat Menu Kue
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex min-h-0 flex-1 flex-col"
    >
      {/* Scrollable Body: Cart Items + Order Form + Summary */}
      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {/* Cart Items List */}
        <section aria-label="Daftar kue di keranjang" className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
              Daftar Pesanan ({totals.totalQty} kue)
            </h3>
          </div>

          <ul className="space-y-2.5">
            {cart.map((item) => (
              <li
                key={item.cartKey}
                className="flex gap-3 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/55 p-3"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--border-warm)]">
                  <ProductImage
                    name={item.name}
                    categoryLabel="Jenju"
                    placeholder={item.placeholder ?? DEFAULT_ITEM_PLACEHOLDER}
                    src={item.image}
                    hasLocalImage={Boolean(availableImageMap[item.productId])}
                    size="sm"
                    aspectClassName="aspect-square"
                    className="h-full w-full"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                        {item.name}
                      </p>
                      {item.variantLabel ? (
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {item.variantLabel}
                        </p>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartKey)}
                      aria-label={`Hapus ${item.name} dari keranjang`}
                      className="-mt-1.5 -mr-1.5 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--status-kritis-bg)] hover:text-[var(--status-kritis-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="price-idr tabular-nums text-sm font-bold text-[var(--text-primary)]">
                      {formatIDR(item.unitPrice * item.quantity)}
                    </p>

                    <div className="flex items-center overflow-hidden rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, -1)}
                        aria-label={`Kurangi jumlah ${item.name}`}
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-caramel)]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="price-idr tabular-nums min-w-8 text-center text-sm font-bold text-[var(--text-primary)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, 1)}
                        aria-label={`Tambah jumlah ${item.name}`}
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-caramel)]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Order Details Form */}
        <section
          aria-label="Detail pemesanan"
          className="space-y-4 border-t border-[var(--border-warm)] pt-4"
        >
          <h3 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            Detail Pemesan &amp; Pengiriman
          </h3>

          {/* Customer Name */}
          <div>
            <label
              htmlFor="checkout-customer-name"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              Nama Pemesan <span className="text-[var(--status-kritis-text)]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="checkout-customer-name"
              type="text"
              required
              value={customerName}
              onChange={(event) => {
                setCustomerName(event.target.value);
                if (nameError) {
                  setNameError("");
                }
              }}
              placeholder="Contoh: Ibu Ratna / Bapak Budi"
              aria-invalid={nameError.length > 0}
              aria-describedby={nameError ? "customer-name-error" : undefined}
              className={cn(
                "h-11 w-full rounded-xl border bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:outline-none focus:ring-2",
                nameError
                  ? "border-[var(--status-kritis-text)] focus:border-[var(--status-kritis-text)] focus:ring-[var(--status-kritis-text)]/20"
                  : "border-[var(--border-warm)] focus:border-[var(--accent-caramel)] focus:ring-[var(--accent-caramel)]/25"
              )}
            />
            {nameError ? (
              <p
                id="customer-name-error"
                role="alert"
                className="mt-1 text-xs font-medium text-[var(--status-kritis-text)]"
              >
                {nameError}
              </p>
            ) : null}
          </div>

          {/* Delivery Method */}
          <div>
            <p className="mb-1.5 text-xs font-semibold text-[var(--text-primary)]">
              Metode Pengiriman
            </p>
            <div
              role="radiogroup"
              aria-label="Pilih metode pengiriman"
              className="grid grid-cols-2 gap-2"
            >
              {DELIVERY_OPTIONS.map((option) => {
                const isSelected = deliveryMethod === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setDeliveryMethod(option.value)}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-semibold leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]",
                      isSelected
                        ? "border-[var(--accent-caramel)] bg-[var(--accent-soft)] text-[var(--text-primary)] shadow-2xs"
                        : "border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-cream)]"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
              {activeDeliveryOption.hint}
            </p>
          </div>

          {/* Delivery / Pickup Date */}
          <div>
            <label
              htmlFor="checkout-delivery-date"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              Tanggal Ambil / Kirim
            </label>
            <input
              id="checkout-delivery-date"
              type="date"
              min={todayIso}
              value={deliveryDate}
              onChange={(event) => setDeliveryDate(event.target.value)}
              className="h-11 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent-caramel)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-caramel)]/25"
            />
          </div>

          {/* Upsell Checkbox: Kartu Ucapan (+Rp3.000) */}
          <div className="rounded-xl border border-[#E3CCB7] bg-[var(--accent-soft)]/50 p-3">
            <label
              htmlFor="checkout-greeting-card"
              className="flex min-h-11 cursor-pointer items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5">
                <input
                  id="checkout-greeting-card"
                  type="checkbox"
                  checked={includeGreetingCard}
                  onChange={(event) =>
                    setIncludeGreetingCard(event.target.checked)
                  }
                  className="h-5 w-5 shrink-0 cursor-pointer rounded border-[#C9B39E] accent-[var(--accent-caramel)]"
                />
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    <Gift
                      className="h-4 w-4 text-[var(--accent-caramel)]"
                      aria-hidden="true"
                    />
                    <span>Tambah Kartu Ucapan</span>
                  </span>
                  <span className="block text-[11px] text-[var(--text-secondary)]">
                    Cocok untuk hampers, ulang tahun, atau hantaran keluarga
                  </span>
                </div>
              </div>

              <Badge variant="bestseller" className="price-idr tabular-nums shrink-0">
                +{formatIDR(GREETING_CARD_PRICE)}
              </Badge>
            </label>

            {includeGreetingCard ? (
              <div className="mt-2.5">
                <label
                  htmlFor="checkout-greeting-message"
                  className="mb-1 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Isi Kartu Ucapan
                </label>
                <textarea
                  id="checkout-greeting-message"
                  rows={2}
                  value={greetingMessage}
                  onChange={(event) => setGreetingMessage(event.target.value)}
                  placeholder="Contoh: Selamat Natal & Tahun Baru, semoga selalu sehat dan penuh berkah. Dari Keluarga Budi."
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-caramel)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-caramel)]/25"
                />
              </div>
            ) : null}
          </div>

          {/* Optional Additional Notes */}
          <div>
            <label
              htmlFor="checkout-notes"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              Catatan Tambahan{" "}
              <span className="font-normal text-[var(--text-secondary)]">
                (opsional)
              </span>
            </label>
            <textarea
              id="checkout-notes"
              rows={2}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Contoh: Tolong dipotong 16 bagian, ambil sekitar jam 10 pagi"
              className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-caramel)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-caramel)]/25"
            />
          </div>
        </section>

        {/* Payment Summary & Marketplace Savings */}
        <section
          aria-label="Ringkasan pembayaran"
          className="space-y-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/80 p-3.5"
        >
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Subtotal Kue ({totals.totalQty} item)</span>
            <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
              {formatIDR(totals.subtotal)}
            </span>
          </div>

          {includeGreetingCard ? (
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span>Kartu Ucapan Personal</span>
              <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                +{formatIDR(totals.greetingCardFee)}
              </span>
            </div>
          ) : null}

          <div className="flex items-center justify-between border-t border-[var(--border-warm)] pt-2">
            <span className="text-sm font-bold text-[var(--text-primary)]">
              Total Bayar
            </span>
            <span className="price-idr tabular-nums text-lg font-bold text-[var(--text-primary)]">
              {formatIDR(totals.totalAmount)}
            </span>
          </div>

          {totals.totalSavings > 0 ? (
            <div className="flex items-center gap-2 rounded-lg bg-[var(--status-aman-bg)] px-2.5 py-2 text-xs font-semibold text-[var(--wa-green)]">
              <BadgePercent className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="price-idr tabular-nums">
                Estimasi hemat {formatIDR(totals.totalSavings)} dibanding beli di
                marketplace!
              </span>
            </div>
          ) : null}
        </section>
      </div>

      {/* Sticky Footer CTA */}
      <SheetFooter>
        <Button
          type="submit"
          variant="whatsapp"
          size="lg"
          className="w-full shadow-sm"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>Pesan via WhatsApp</span>
        </Button>

        {IS_DEMO_MODE ? (
          <p className="text-center text-[11px] leading-snug text-[var(--text-secondary)]">
            Mode Demo aktif: Pesan diarahkan ke nomor simulasi &amp; otomatis
            masuk ke Dashboard Owner.
          </p>
        ) : null}
      </SheetFooter>
    </form>
  );
}

export interface CartDrawerProps {
  availableImageMap: Record<string, boolean>;
}

export function CartDrawer({ availableImageMap }: CartDrawerProps) {
  const isStoreReady = useStoreReady();
  const isCartOpen = useJenjuStore((state) => state.isCartOpen);
  const setCartOpen = useJenjuStore((state) => state.setCartOpen);

  const [confirmation, setConfirmation] =
    React.useState<SubmittedOrderConfirmation | null>(null);

  const handleCheckoutSuccess = (info: SubmittedOrderConfirmation) => {
    setConfirmation(info);
    setCartOpen(false);
  };

  const handleBrowseCatalog = () => {
    setCartOpen(false);
    const catalogElement = document.getElementById("katalog");
    catalogElement?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="responsive" className="overflow-hidden">
          <SheetHeader>
            <SheetTitle>Keranjang Pesanan</SheetTitle>
            <SheetDescription>
              Lengkapi data singkat di bawah, lalu kirim pesanan langsung via
              WhatsApp.
            </SheetDescription>
          </SheetHeader>

          {isStoreReady && isCartOpen ? (
            <CartDrawerFormBody
              availableImageMap={availableImageMap}
              onCheckoutSuccess={handleCheckoutSuccess}
              onBrowseCatalog={handleBrowseCatalog}
            />
          ) : null}
        </SheetContent>
      </Sheet>

      {/* Post-Checkout Confirmation Notification Banner */}
      {confirmation ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-lg sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-full"
        >
          <div className="relative rounded-2xl border border-[#1F7A4C]/30 bg-[var(--bg-surface)] p-4 shadow-2xl shadow-[#2B1E16]/20">
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              aria-label="Tutup notifikasi pesanan"
              className="absolute top-2 right-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-start gap-3 pr-9">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--status-aman-bg)] text-[var(--wa-green)]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  Pesanan {confirmation.orderId} berhasil dicatat!
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Atas nama{" "}
                  <span className="font-semibold text-[var(--text-primary)]">
                    {confirmation.customerName}
                  </span>{" "}
                  ({confirmation.totalQty} kue ·{" "}
                  <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                    {formatIDR(confirmation.totalAmount)}
                  </span>
                  ). Template WhatsApp telah dibuka &amp; stok gudang otomatis
                  diperbarui.
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
              {IS_DEMO_MODE ? (
                <Button asChild variant="default" size="sm" className="flex-1">
                  <Link href="/demo-owner">
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    <span>Lihat Pesanan di Mode Owner</span>
                  </Link>
                </Button>
              ) : null}

              <Button asChild variant="whatsapp" size="sm" className="flex-1">
                <a
                  href={confirmation.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Buka WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
