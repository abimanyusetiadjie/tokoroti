"use client";

import { Minus, Plus } from "lucide-react";

import { PRODUCT_CATEGORIES } from "@/data/products";
import { formatIDR } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product, ProductBadge } from "@/types";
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

  const savings =
    product.marketplacePrice !== undefined &&
    product.marketplacePrice > product.directPrice
      ? product.marketplacePrice - product.directPrice
      : 0;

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
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs transition-shadow duration-200 hover:shadow-md">
      {/* Uniform 4:5 Product Image */}
      <div
        className={cn(
          "relative aspect-[4/5] w-full overflow-hidden bg-stone-100",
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
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {primaryBadge ? (
          <div className="pointer-events-none absolute top-2.5 left-2.5 z-10">
            <Badge variant={getBadgeVariant(primaryBadge)}>
              {primaryBadge}
            </Badge>
          </div>
        ) : null}

        {hasVariants && product.variants ? (
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 rounded-md bg-stone-900/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
            {product.variants.length} varian
          </span>
        ) : null}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="min-w-0">
          {hasVariants ? (
            <button
              type="button"
              onClick={handleCardInspect}
              className="cursor-pointer text-left focus-visible:outline-none focus-visible:underline"
            >
              <h3 className="line-clamp-2 text-sm font-bold leading-snug text-stone-900 transition-colors group-hover:text-amber-800 sm:text-[15px]">
                {product.name}
              </h3>
            </button>
          ) : (
            <h3 className="line-clamp-2 text-sm font-bold leading-snug text-stone-900 sm:text-[15px]">
              {product.name}
            </h3>
          )}

          {product.sizeInfo ? (
            <p className="mt-1 line-clamp-1 text-xs text-stone-500">
              {product.sizeInfo}
            </p>
          ) : null}
        </div>

        {/* Price & Savings */}
        <div className="mt-2.5">
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            {hasPriceRange ? (
              <span className="text-[11px] font-medium text-stone-500">
                Mulai
              </span>
            ) : null}
            <span className="price-idr tabular-nums text-sm font-bold text-stone-900 sm:text-base">
              {formatIDR(product.directPrice)}
            </span>
            {savings > 0 && product.marketplacePrice !== undefined ? (
              <span className="price-idr tabular-nums text-xs text-stone-400 line-through">
                {formatIDR(product.marketplacePrice)}
              </span>
            ) : null}
          </div>

          {savings > 0 ? (
            <p className="price-idr tabular-nums mt-0.5 text-[11px] font-semibold text-emerald-700">
              Hemat {formatIDR(savings)}
            </p>
          ) : null}
        </div>

        {/* Action Button / 44px Touch Stepper */}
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
              <span>{hasVariants ? "Pilih Varian" : "Tambah"}</span>
            </Button>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between overflow-hidden rounded-lg border border-amber-300 bg-amber-50">
                <button
                  type="button"
                  onClick={handleDecrement}
                  aria-label={`Kurangi jumlah ${product.name}`}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-amber-900 transition-colors hover:bg-amber-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="price-idr tabular-nums flex-1 text-center text-sm font-bold text-stone-900"
                >
                  {totalProductQty}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  aria-label={`Tambah jumlah ${product.name}`}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-amber-900 transition-colors hover:bg-amber-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {hasVariants ? (
                <button
                  type="button"
                  onClick={() => onOpenVariantModal(product)}
                  className="w-full cursor-pointer text-center text-xs font-semibold text-amber-800 hover:underline"
                >
                  {matchingCartItems.length > 1
                    ? `${matchingCartItems.length} varian · Atur`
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
