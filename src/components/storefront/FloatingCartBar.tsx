"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";

import { calculateCartTotals, formatIDR } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import { Button } from "@/components/ui/button";

export function FloatingCartBar() {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const isCartOpen = useJenjuStore((state) => state.isCartOpen);
  const setCartOpen = useJenjuStore((state) => state.setCartOpen);

  if (!isStoreReady || cart.length === 0 || isCartOpen) {
    return null;
  }

  const totals = calculateCartTotals(cart, false);

  return (
    <div
      role="region"
      aria-label="Ringkasan keranjang belanja"
      className="pointer-events-none fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl sm:inset-x-4 sm:bottom-5"
    >
      <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-forest px-4 py-3 text-white shadow-2xl shadow-forest/30">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-cream">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="price-idr tabular-nums absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-bakery-orange px-1 text-[11px] font-extrabold text-white">
              {totals.totalQty}
            </span>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-emerald-100/85">
              <span className="price-idr tabular-nums font-bold text-white">
                {totals.totalQty} item
              </span>{" "}
              di keranjang
            </p>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <p className="price-idr tabular-nums text-base font-extrabold text-white">
                {formatIDR(totals.subtotal)}
              </p>
              {totals.totalSavings > 0 ? (
                <span className="price-idr tabular-nums hidden text-xs font-bold text-orange-300 sm:inline">
                  Hemat {formatIDR(totals.totalSavings)}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <Button
          variant="orange"
          size="default"
          onClick={() => setCartOpen(true)}
          className="shrink-0 font-display text-xs font-extrabold tracking-wider uppercase sm:text-sm"
        >
          <span>Lanjut Pesan</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
