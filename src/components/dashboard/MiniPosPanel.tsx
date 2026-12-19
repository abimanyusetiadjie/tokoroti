"use client";

import * as React from "react";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Minus,
  Plus,
  QrCode,
  Receipt,
  ShoppingBasket,
  Trash2,
  X,
} from "lucide-react";

import { getMiniPosProducts } from "@/data/products";
import {
  formatIDR,
  getPaymentMethodLabel,
  getStockStatus,
} from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { useJenjuStore } from "@/store/useJenjuStore";
import type {
  PaymentMethod,
  PosOrderItem,
  Product,
  WarehouseItem,
} from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PosPaymentOption = Extract<PaymentMethod, "TUNAI" | "QRIS">;

interface PosToastSummary {
  orderId: string;
  totalQty: number;
  totalAmount: number;
  paymentMethod: PosPaymentOption;
}

export interface MiniPosPanelProps {
  warehouseStock: WarehouseItem[];
  availableImageMap?: Record<string, boolean>;
  onNavigateTab: (tab: "overview" | "stock") => void;
}

const POS_PRODUCTS: readonly Product[] = getMiniPosProducts();

function getShortPosTitle(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*/g, "").trim();
}

export function MiniPosPanel({
  warehouseStock,
  availableImageMap = {},
  onNavigateTab,
}: MiniPosPanelProps) {
  const submitPosOrder = useJenjuStore((state) => state.submitPosOrder);

  const [posItems, setPosItems] = React.useState<PosOrderItem[]>([]);
  const [paymentMethod, setPaymentMethod] =
    React.useState<PosPaymentOption>("TUNAI");
  const [customerNote, setCustomerNote] = React.useState<string>("");
  const [toastSummary, setToastSummary] =
    React.useState<PosToastSummary | null>(null);

  const toastTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const stockLookup = React.useMemo(() => {
    const map = new Map<string, WarehouseItem>();
    for (const item of warehouseStock) {
      map.set(item.id, item);
    }
    return map;
  }, [warehouseStock]);

  const posQtyByProductId = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const item of posItems) {
      map.set(item.productId, item.quantity);
    }
    return map;
  }, [posItems]);

  const totalQty = posItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = posItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handleAddProduct = (product: Product) => {
    setPosItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          unitPrice: product.directPrice,
          quantity: 1,
          stockItemId: product.stockItemId,
        },
      ];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setPosItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setPosItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleCompleteSale = () => {
    if (posItems.length === 0) {
      return;
    }

    const createdOrder = submitPosOrder(
      posItems,
      paymentMethod,
      customerNote.trim() || undefined
    );

    if (!createdOrder) {
      return;
    }

    setPosItems([]);
    setCustomerNote("");
    setToastSummary({
      orderId: createdOrder.id,
      totalQty: createdOrder.totalQty,
      totalAmount: createdOrder.totalAmount,
      paymentMethod,
    });

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastSummary(null);
    }, 7000);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: 8 Best-Seller Touch Grid */}
        <section
          aria-labelledby="mini-pos-grid-heading"
          className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="mini-pos-grid-heading"
                className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
              >
                Mini-POS Kasir Toko — 8 Produk Terlaris
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Ketuk kartu kue untuk langsung memasukkan ke daftar transaksi
                walk-in kasir Taman Poris Gaga.
              </p>
            </div>
            <Badge variant="walkIn" className="px-2.5 py-1">
              Kanal: Kasir Toko
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {POS_PRODUCTS.map((product) => {
              const selectedQty = posQtyByProductId.get(product.id) ?? 0;
              const linkedStock = product.stockItemId
                ? stockLookup.get(product.stockItemId)
                : undefined;
              const stockStatus = linkedStock
                ? getStockStatus(
                    linkedStock.currentStock,
                    linkedStock.minThreshold
                  )
                : "AMAN";

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handleAddProduct(product)}
                  className={cn(
                    "group relative flex min-h-[144px] cursor-pointer flex-col overflow-hidden rounded-xl border p-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] active:scale-[0.99]",
                    selectedQty > 0
                      ? "border-[var(--accent-caramel)] bg-[var(--accent-soft)]/55 shadow-xs"
                      : "border-[var(--border-warm)] bg-[var(--bg-cream)]/45 hover:border-[var(--accent-caramel)]/50 hover:bg-[var(--accent-soft)]/30"
                  )}
                >
                  {/* Active POS Qty Pill */}
                  {selectedQty > 0 ? (
                    <span className="price-idr tabular-nums absolute top-2 right-2 z-10 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--accent-caramel)] px-1.5 text-xs font-bold text-white shadow-xs">
                      &times;{selectedQty}
                    </span>
                  ) : null}

                  {/* Compact Editorial Thumbnail */}
                  <div className="h-16 w-full overflow-hidden rounded-lg border border-[var(--border-warm)]/80">
                    <ProductImage
                      name={product.name}
                      categoryLabel="POS"
                      placeholder={product.placeholder}
                      src={product.image}
                      hasLocalImage={Boolean(availableImageMap[product.id])}
                      size="sm"
                      aspectClassName="aspect-auto"
                      className="h-full w-full"
                    />
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs font-bold leading-snug text-[var(--text-primary)] sm:text-[13px]">
                    {getShortPosTitle(product.name)}
                  </p>

                  <div className="mt-auto pt-2">
                    <p className="price-idr tabular-nums text-sm font-bold text-[var(--accent-caramel)]">
                      {formatIDR(product.directPrice)}
                    </p>
                    {linkedStock ? (
                      <p
                        className={cn(
                          "price-idr tabular-nums mt-0.5 text-[10px] font-semibold",
                          stockStatus === "KRITIS"
                            ? "text-[var(--status-kritis-text)]"
                            : stockStatus === "MENIPIS"
                              ? "text-[var(--status-menipis-text)]"
                              : "text-[var(--text-secondary)]"
                        )}
                      >
                        Stok: {linkedStock.currentStock} {linkedStock.unit}
                      </p>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right/Bottom: Cashier Receipt & Payment Panel */}
        <section
          aria-labelledby="mini-pos-cart-heading"
          className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs lg:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-warm)] pb-3">
              <div className="flex items-center gap-2">
                <Receipt
                  className="h-5 w-5 text-[var(--accent-caramel)]"
                  aria-hidden="true"
                />
                <h3
                  id="mini-pos-cart-heading"
                  className="font-display text-lg font-bold text-[var(--text-primary)]"
                >
                  Daftar Belanja Kasir
                </h3>
              </div>

              {posItems.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setPosItems([])}
                  className="cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--status-kritis-bg)] hover:text-[var(--status-kritis-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
                >
                  Kosongkan
                </button>
              ) : null}
            </div>

            {posItems.length === 0 ? (
              <div className="my-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-warm)] bg-[var(--bg-cream)]/50 px-4 py-8 text-center">
                <ShoppingBasket
                  className="h-8 w-8 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <p className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
                  Belum ada item dipilih
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Ketuk salah satu dari 8 kue terlaris di samping untuk memulai
                  transaksi kasir.
                </p>
              </div>
            ) : (
              <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-0.5">
                {posItems.map((item) => (
                  <li
                    key={item.productId}
                    className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/60 p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="line-clamp-1 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                          {getShortPosTitle(item.name)}
                        </p>
                        <p className="price-idr tabular-nums text-[11px] text-[var(--text-secondary)]">
                          {formatIDR(item.unitPrice)} &times; {item.quantity}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.productId)}
                        aria-label={`Hapus ${item.name} dari daftar kasir`}
                        className="-mt-1 -mr-1 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--status-kritis-bg)] hover:text-[var(--status-kritis-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="price-idr tabular-nums text-sm font-bold text-[var(--text-primary)]">
                        {formatIDR(item.unitPrice * item.quantity)}
                      </p>

                      <div className="flex items-center overflow-hidden rounded-lg border border-[var(--border-warm)] bg-[var(--bg-surface)]">
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(item.productId, -1)}
                          aria-label={`Kurangi ${item.name}`}
                          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] sm:h-9 sm:w-9"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="price-idr tabular-nums min-w-8 text-center text-xs font-bold text-[var(--text-primary)]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(item.productId, 1)}
                          aria-label={`Tambah ${item.name}`}
                          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] sm:h-9 sm:w-9"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Payment Method + Total + Submit */}
          <div className="mt-4 space-y-3.5 border-t border-[var(--border-warm)] pt-4">
            {/* Optional Walk-in Name */}
            <div>
              <label
                htmlFor="pos-customer-note"
                className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Nama Pembeli{" "}
                <span className="font-normal text-[var(--text-muted)]">
                  (opsional)
                </span>
              </label>
              <input
                id="pos-customer-note"
                type="text"
                value={customerNote}
                onChange={(event) => setCustomerNote(event.target.value)}
                placeholder="Pembeli Walk-in (Kasir Toko)"
                className="h-11 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/50 px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-caramel)] focus:bg-[var(--bg-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-caramel)]/25"
              />
            </div>

            {/* Payment Method Toggle (Tunai / QRIS) */}
            <div>
              <p className="mb-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                Metode Pembayaran
              </p>
              <div
                role="radiogroup"
                aria-label="Pilih metode pembayaran kasir"
                className="grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={paymentMethod === "TUNAI"}
                  onClick={() => setPaymentMethod("TUNAI")}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] sm:text-sm",
                    paymentMethod === "TUNAI"
                      ? "border-[var(--accent-caramel)] bg-[var(--accent-soft)] text-[var(--text-primary)] shadow-2xs"
                      : "border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-cream)]"
                  )}
                >
                  <Banknote
                    className="h-4 w-4 text-[var(--accent-caramel)]"
                    aria-hidden="true"
                  />
                  <span>Tunai</span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={paymentMethod === "QRIS"}
                  onClick={() => setPaymentMethod("QRIS")}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] sm:text-sm",
                    paymentMethod === "QRIS"
                      ? "border-[var(--accent-caramel)] bg-[var(--accent-soft)] text-[var(--text-primary)] shadow-2xs"
                      : "border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-cream)]"
                  )}
                >
                  <QrCode
                    className="h-4 w-4 text-[var(--accent-caramel)]"
                    aria-hidden="true"
                  />
                  <span>QRIS</span>
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-baseline justify-between rounded-xl bg-[var(--bg-cream)] px-3.5 py-3">
              <div>
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  Total Transaksi
                </p>
                <p className="price-idr tabular-nums text-[11px] text-[var(--text-muted)]">
                  {totalQty} item · {getPaymentMethodLabel(paymentMethod)}
                </p>
              </div>
              <p className="price-idr tabular-nums text-xl font-bold text-[var(--text-primary)]">
                {formatIDR(totalAmount)}
              </p>
            </div>

            <Button
              variant="default"
              size="lg"
              onClick={handleCompleteSale}
              disabled={posItems.length === 0}
              className="w-full shadow-xs"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Selesaikan Transaksi Kasir</span>
            </Button>
          </div>
        </section>
      </div>

      {/* POS Success Toast */}
      {toastSummary ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-3 bottom-4 z-50 mx-auto max-w-md sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-full"
        >
          <div className="relative rounded-2xl border border-[#1F7A4C]/30 bg-[var(--bg-surface)] p-4 shadow-2xl shadow-[#2B1E16]/20">
            <button
              type="button"
              onClick={() => setToastSummary(null)}
              aria-label="Tutup notifikasi transaksi kasir"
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
                  Transaksi Kasir tercatat — Omzet &amp; Stok Gudang diperbarui
                </p>
                <p className="price-idr tabular-nums mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {toastSummary.orderId} · {toastSummary.totalQty} kue ·{" "}
                  <strong className="text-[var(--text-primary)]">
                    {formatIDR(toastSummary.totalAmount)}
                  </strong>{" "}
                  ({getPaymentMethodLabel(toastSummary.paymentMethod)})
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setToastSummary(null);
                  onNavigateTab("overview");
                }}
                className="flex-1"
              >
                <span>Lihat Ringkasan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setToastSummary(null);
                  onNavigateTab("stock");
                }}
                className="flex-1"
              >
                <span>Cek Stok Gudang</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
