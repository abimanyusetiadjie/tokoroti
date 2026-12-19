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
  DialogFooter,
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
    <DialogContent className="max-w-md sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-start gap-3.5">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--border-warm)]">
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
              <span className="text-[11px] font-semibold tracking-wider text-[var(--accent-caramel)] uppercase">
                {categoryLabel}
              </span>
              <DialogTitle className="mt-0.5 text-lg leading-snug">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-1 line-clamp-2 text-xs leading-relaxed sm:text-sm">
                {product.shortDescription}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Variant Selection List */}
        {variants.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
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
                      "flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]",
                      isSelected
                        ? "border-[var(--accent-caramel)] bg-[var(--accent-soft)]/55"
                        : "border-[var(--border-warm)] bg-[var(--bg-surface)] hover:bg-[var(--bg-cream)]"
                    )}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                          isSelected
                            ? "border-[var(--accent-caramel)] bg-[var(--accent-caramel)] text-white"
                            : "border-[#C9B9A8] bg-white"
                        )}
                      >
                        {isSelected ? <Check className="h-3 w-3" /> : null}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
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
                          className="mt-0.5"
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Quantity Selector & Submit */}
        <div className="flex items-center justify-between rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5">
          <div>
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Jumlah Pesanan
            </p>
            <p className="price-idr tabular-nums text-[11px] text-[var(--text-secondary)]">
              {formatIDR(unitPrice)} / kotak
            </p>
          </div>

          <div className="flex items-center overflow-hidden rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)]">
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
              aria-label="Kurangi jumlah"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-caramel)]"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="price-idr tabular-nums min-w-10 text-center text-sm font-bold text-[var(--text-primary)]"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              aria-label="Tambah jumlah"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-caramel)]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="default"
            size="lg"
            onClick={handleAddToCart}
            className="w-full"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="price-idr tabular-nums">
              Tambah ke Keranjang — {formatIDR(lineTotal)}
            </span>
          </Button>
        </DialogFooter>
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
