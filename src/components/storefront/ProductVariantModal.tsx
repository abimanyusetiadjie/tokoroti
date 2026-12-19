"use client";

import * as React from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";

import { PRODUCT_CATEGORIES } from "@/data/products";
import { formatIDR } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product, ProductVariant } from "@/types";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductImage } from "@/components/shared/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const CATEGORY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  PRODUCT_CATEGORIES.map((category) => [category.id, category.shortLabel])
);

export interface ProductVariantModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hasLocalImage?: boolean;
}

interface ProductVariantModalBodyProps {
  product: Product;
  hasLocalImage: boolean;
  onClose: () => void;
}

function ProductVariantModalBody({
  product,
  hasLocalImage,
  onClose,
}: ProductVariantModalBodyProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const addToCart = useJenjuStore((state) => state.addToCart);

  const variants = product.variants ?? [];
  const [selectedVariantId, setSelectedVariantId] = React.useState<string>(
    () => variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = React.useState<number>(1);

  const activeVariant: ProductVariant | undefined =
    variants.find((variant) => variant.id === selectedVariantId) ?? variants[0];

  const unitPrice = activeVariant?.directPrice ?? product.directPrice;
  const marketplaceUnitPrice =
    activeVariant?.marketplacePrice ?? product.marketplacePrice;
  const lineTotal = unitPrice * quantity;
  const categoryLabel = CATEGORY_LABEL_MAP[product.category] ?? "Jenju Bakery";

  const getVariantQtyInCart = (variantId: string): number => {
    if (!isStoreReady) {
      return 0;
    }
    const key = `${product.id}__${variantId}`;
    return cart.find((item) => item.cartKey === key)?.quantity ?? 0;
  };

  const handleAddToCart = () => {
    const variantId = activeVariant?.id;
    const cartKey = `${product.id}__${variantId ?? "default"}`;

    addToCart(
      {
        cartKey,
        productId: product.id,
        variantId,
        name: product.name,
        variantLabel: activeVariant?.label,
        unitPrice,
        marketplaceUnitPrice,
        image: product.image,
        placeholder: product.placeholder,
        stockItemId: product.stockItemId,
      },
      quantity
    );

    onClose();
  };

  return (
    <DialogContent className="inset-x-0 top-auto bottom-0 left-auto flex max-h-[88dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-t-2xl rounded-b-none border-x-0 border-b-0 p-0 data-[state=open]:animate-[jenju-slide-in-bottom_200ms_ease-out] data-[state=closed]:animate-[jenju-slide-out-bottom_160ms_ease-in] sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border sm:data-[state=open]:animate-[jenju-dialog-in_180ms_ease-out] sm:data-[state=closed]:animate-[jenju-dialog-out_140ms_ease-in]">
      {/* Mobile Bottom-Sheet Drag Handle */}
      <div
        aria-hidden="true"
        className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-forest/15 sm:hidden"
      />

      {/* Sticky Top Product Summary */}
      <div className="shrink-0 border-b border-forest/10 px-4 pt-3 pb-3.5 sm:px-6 sm:pt-5 sm:pb-4">
        <DialogHeader className="pr-10">
          <div className="flex min-w-0 items-start gap-3">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-forest/12 bg-cream sm:h-20 sm:w-20">
              <ProductImage
                name={product.name}
                categoryLabel={categoryLabel}
                placeholder={product.placeholder}
                src={product.image}
                hasLocalImage={hasLocalImage}
                size="sm"
                aspectClassName="aspect-square"
                className="h-full w-full"
              />
            </div>

            <div className="min-w-0 flex-1">
              <span className="block font-display text-[10px] font-black tracking-widest text-bakery-orange uppercase sm:text-[11px]">
                {categoryLabel}
              </span>
              <DialogTitle className="mt-0.5 text-base leading-snug sm:text-lg">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-0.5 line-clamp-2 text-xs leading-relaxed sm:text-sm">
                {product.shortDescription}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
      </div>

      {/* Scrollable Middle Area: Variants + Quantity */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6">
        {variants.length > 0 ? (
          <div className="space-y-2">
            <p className="font-display text-[11px] font-black tracking-wider text-[var(--text-secondary)] uppercase">
              Pilih Varian Rasa / Ukuran
            </p>
            <div
              role="radiogroup"
              aria-label={`Pilihan varian ${product.name}`}
              className="flex flex-col gap-2"
            >
              {variants.map((variant) => {
                const isSelected = activeVariant?.id === variant.id;
                const qtyInCart = getVariantQtyInCart(variant.id);

                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={cn(
                      "flex min-h-12 w-full min-w-0 cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange",
                      isSelected
                        ? "border-bakery-orange bg-cream/70"
                        : "border-forest/15 bg-white hover:bg-cream/35"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isSelected
                          ? "border-bakery-orange bg-bakery-orange text-white"
                          : "border-forest/30 bg-white"
                      )}
                    >
                      {isSelected ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-sm font-bold leading-snug text-forest">
                          {variant.label}
                        </span>
                        {qtyInCart > 0 ? (
                          <Badge variant="aman" className="text-[10px]">
                            {qtyInCart} di keranjang
                          </Badge>
                        ) : null}
                      </div>
                      <PriceDisplay
                        directPrice={variant.directPrice}
                        marketplacePrice={variant.marketplacePrice}
                        showSavingsBadge
                        size="sm"
                        className="mt-1"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Quantity Selector */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-forest/12 bg-cream/60 px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="text-xs font-bold text-forest">Jumlah Pesanan</p>
            <p className="price-idr tabular-nums text-[11px] text-[var(--text-secondary)]">
              {formatIDR(unitPrice)} / kotak
            </p>
          </div>

          <div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-forest/15 bg-white">
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
              aria-label="Kurangi jumlah"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bakery-orange sm:h-11 sm:w-11"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="price-idr tabular-nums min-w-9 text-center text-sm font-extrabold text-forest"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              aria-label="Tambah jumlah"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bakery-orange sm:h-11 sm:w-11"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Add-to-Cart CTA (Safe Area & Wrap-Safe on 320px–360px Android) */}
      <div className="shrink-0 border-t border-forest/10 bg-white px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-4">
        <Button
          variant="default"
          size="lg"
          onClick={handleAddToCart}
          className="h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center leading-snug"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="price-idr tabular-nums font-display text-xs font-black tracking-wide uppercase sm:text-sm">
            Tambah ke Keranjang &mdash; {formatIDR(lineTotal)}
          </span>
        </Button>
      </div>
    </DialogContent>
  );
}

export function ProductVariantModal({
  product,
  open,
  onOpenChange,
  hasLocalImage = false,
}: ProductVariantModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && product ? (
        <ProductVariantModalBody
          key={product.id}
          product={product}
          hasLocalImage={hasLocalImage}
          onClose={() => onOpenChange(false)}
        />
      ) : null}
    </Dialog>
  );
}
