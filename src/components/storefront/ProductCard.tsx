"use client";

import { Layers, Minus, Plus } from "lucide-react";

import { PRODUCT_CATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product, ProductBadge } from "@/types";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductImage } from "@/components/shared/ProductImage";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CATEGORY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  PRODUCT_CATEGORIES.map((category) => [category.id, category.shortLabel])
);

function getBadgeVariant(badge: ProductBadge): BadgeProps["variant"] {
  switch (badge) {
    case "Best Seller":
      return "bestseller";
    case "Hampers":
      return "hampers";
    case "Favorit":
    case "Rekomendasi Owner":
      return "soft";
  }
}

export interface ProductCardProps {
  product: Product;
  hasLocalImage?: boolean;
  onOpenVariantModal: (product: Product) => void;
}

export function ProductCard({
  product,
  hasLocalImage = false,
  onOpenVariantModal,
}: ProductCardProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const addToCart = useJenjuStore((state) => state.addToCart);
  const updateQuantity = useJenjuStore((state) => state.updateQuantity);

  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const hasPriceRange = Boolean(
    product.variants &&
      new Set(product.variants.map((variant) => variant.directPrice)).size > 1
  );

  const defaultCartKey = `${product.id}__default`;
  const matchingCartItems = isStoreReady
    ? cart.filter((item) => item.productId === product.id)
    : [];
  const totalProductQty = matchingCartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const primaryCartItem =
    matchingCartItems.length === 1 ? matchingCartItems[0] : undefined;

  const categoryLabel = CATEGORY_LABEL_MAP[product.category] ?? "Jenju Bakery";
  const primaryBadge = product.badges?.[0];

  const handleQuickAdd = () => {
    if (hasVariants) {
      onOpenVariantModal(product);
      return;
    }

    addToCart({
      cartKey: defaultCartKey,
      productId: product.id,
      name: product.name,
      unitPrice: product.directPrice,
      marketplaceUnitPrice: product.marketplacePrice,
      image: product.image,
      placeholder: product.placeholder,
      stockItemId: product.stockItemId,
    });
  };

  const handleDecrement = () => {
    if (hasVariants && matchingCartItems.length > 1) {
      onOpenVariantModal(product);
      return;
    }
    const targetKey = primaryCartItem?.cartKey ?? defaultCartKey;
    updateQuantity(targetKey, -1);
  };

  const handleIncrement = () => {
    if (hasVariants && matchingCartItems.length > 1) {
      onOpenVariantModal(product);
      return;
    }
    const targetKey = primaryCartItem?.cartKey ?? defaultCartKey;
    updateQuantity(targetKey, 1);
  };

  const handleCardInspect = () => {
    if (hasVariants) {
      onOpenVariantModal(product);
    }
  };

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-2.5 shadow-2xs transition-shadow duration-200 hover:shadow-md sm:p-3.5">
      {/* Uniform 4:5 Visual Area */}
      <div
        className={cn(
          "relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-placeholder)]",
          hasVariants && "cursor-pointer"
        )}
        onClick={hasVariants ? handleCardInspect : undefined}
      >
        <ProductImage
          name={product.name}
          categoryLabel={categoryLabel}
          placeholder={product.placeholder}
          src={product.image}
          hasLocalImage={hasLocalImage}
          aspectClassName="aspect-[4/5]"
          className="h-full w-full"
        />

        {/* Optional Top-Left Badge */}
        {primaryBadge ? (
          <div className="pointer-events-none absolute top-2 left-2 z-10 sm:top-2.5 sm:left-2.5">
            <Badge variant={getBadgeVariant(primaryBadge)}>
              {primaryBadge}
            </Badge>
          </div>
        ) : null}

        {/* Variant Count Indicator Pill */}
        {hasVariants && product.variants ? (
          <div className="pointer-events-none absolute right-2 bottom-2 z-10 sm:right-2.5 sm:bottom-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2B1E16]/80 px-2 py-0.5 text-[10px] font-semibold text-[#FAF7F2] backdrop-blur-xs">
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>{product.variants.length} varian</span>
            </span>
          </div>
        ) : null}
      </div>

      {/* Product Info */}
      <div className="mt-2.5 flex flex-1 flex-col sm:mt-3">
        <div className="min-w-0">
          {hasVariants ? (
            <button
              type="button"
              onClick={handleCardInspect}
              className="cursor-pointer text-left focus-visible:outline-none focus-visible:underline"
            >
              <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-caramel)] sm:text-[15px]">
                {product.name}
              </h3>
            </button>
          ) : (
            <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-[15px]">
              {product.name}
            </h3>
          )}

          {product.sizeInfo ? (
            <p className="mt-1 line-clamp-1 text-[11px] text-[var(--text-secondary)] sm:text-xs">
              {product.sizeInfo}
            </p>
          ) : null}
        </div>

        {/* Direct Price + Marketplace Savings */}
        <PriceDisplay
          directPrice={product.directPrice}
          marketplacePrice={product.marketplacePrice}
          hasPriceRange={hasPriceRange}
          showSavingsBadge
          size="md"
          className="mt-2"
        />

        {/* Action Button / 44x44px Stepper */}
        <div className="mt-auto pt-3">
          {totalProductQty === 0 ? (
            <Button
              variant="default"
              size="default"
              onClick={handleQuickAdd}
              className="w-full"
              aria-label={
                hasVariants
                  ? `Pilih varian ${product.name}`
                  : `Tambah ${product.name} ke keranjang`
              }
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah</span>
            </Button>
          ) : (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between overflow-hidden rounded-xl border border-[var(--accent-caramel)]/35 bg-[var(--accent-soft)]/60">
                <button
                  type="button"
                  onClick={handleDecrement}
                  aria-label={`Kurangi jumlah ${product.name}`}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[var(--accent-caramel)] transition-colors hover:bg-[var(--accent-caramel)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-caramel)]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <span
                  aria-live="polite"
                  className="price-idr tabular-nums flex-1 text-center text-sm font-bold text-[var(--text-primary)]"
                >
                  {totalProductQty}
                </span>

                <button
                  type="button"
                  onClick={handleIncrement}
                  aria-label={`Tambah jumlah ${product.name}`}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[var(--accent-caramel)] transition-colors hover:bg-[var(--accent-caramel)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-caramel)]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {hasVariants ? (
                <button
                  type="button"
                  onClick={() => onOpenVariantModal(product)}
                  className="w-full cursor-pointer py-0.5 text-center text-[11px] font-semibold text-[var(--accent-caramel)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] rounded"
                >
                  {matchingCartItems.length > 1
                    ? `${matchingCartItems.length} varian di keranjang · Atur`
                    : "Pilih varian lain"}
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
