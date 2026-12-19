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
      className="pointer-events-none fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl sm:inset-x-4 sm:bottom-6"
    >
      <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-[4px] border border-[#B8935E]/35 bg-[#191410]/96 px-4 py-3 text-[#FAF6EF] shadow-2xl shadow-black/30 backdrop-blur-md sm:px-5">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8935E]/40 text-[#DFC498]">
            <ShoppingBag className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            <span className="price-idr tabular-nums absolute -top-2 -right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B8935E] px-1 text-[10px] font-bold text-[#140F0C]">
              {totals.totalQty}
            </span>
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#DFC498] uppercase">
              {totals.totalQty} Sajian Dipilih
            </p>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <p className="price-idr tabular-nums text-base font-semibold text-[#FAF6EF] sm:text-lg">
                {formatIDR(totals.subtotal)}
              </p>
              {totals.totalSavings > 0 ? (
                <span className="price-idr tabular-nums hidden text-[11px] text-[#9FD6B9] sm:inline">
                  Hemat {formatIDR(totals.totalSavings)}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <Button
          variant="ivory"
          size="default"
          onClick={() => setCartOpen(true)}
          className="shrink-0 px-4 text-xs font-semibold tracking-[0.14em] uppercase sm:px-6"
        >
          <span>Lanjut Pesan</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
