"use client";

import { Minus, Plus, SlidersHorizontal } from "lucide-react";

import { formatIDR, getMarketplaceSavings } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product } from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";

export interface ProductCardProps {
  product: Product;
  categoryLabel: string;
  hasLocalImage: boolean;
  onOpenVariants: (product: Product) => void;
}

export function ProductCard({
  product,
  categoryLabel,
  hasLocalImage,
  onOpenVariants,
}: ProductCardProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const addToCart = useJenjuStore((state) => state.addToCart);
  const updateQuantity = useJenjuStore((state) => state.updateQuantity);

  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const defaultCartKey = `${product.id}__default`;

  const directCartQty = isStoreReady
    ? cart.find((item) => item.cartKey === defaultCartKey)?.quantity ?? 0
    : 0;

  const totalProductQty = isStoreReady
    ? cart
        .filter((item) => item.productId === product.id)
        .reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const savings = getMarketplaceSavings(
    product.directPrice,
    product.marketplacePrice
  );

  const primaryBadge = product.badges?.[0];

  const handleQuickAdd = () => {
    if (hasVariants) {
      onOpenVariants(product);
      return;
    }

    addToCart(
      {
        cartKey: defaultCartKey,
        productId: product.id,
        name: product.name,
        unitPrice: product.directPrice,
        marketplaceUnitPrice: product.marketplacePrice,
        image: product.image,
        placeholder: product.placeholder,
        stockItemId: product.stockItemId,
      },
      1
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xs ring-1 ring-forest/10">
      {/* 1:1 Square Warm Cream (#FFF1E0) Milk Bar Photo Container */}
      <div className="relative overflow-hidden bg-cream">
        <button
          type="button"
          onClick={() =>
            hasVariants ? onOpenVariants(product) : handleQuickAdd()
          }
          aria-label={
            hasVariants
              ? `Pilih varian untuk ${product.name}`
              : `Tambah ${product.name} ke keranjang`
          }
          className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bakery-orange"
        >
          <ProductImage
            name={product.name}
            categoryLabel={categoryLabel}
            placeholder={product.placeholder}
            src={product.image}
            hasLocalImage={hasLocalImage}
            aspectClassName="aspect-square"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {/* Top-Left Milk Bar White Pill Promo / Status Badge */}
        {savings > 0 || primaryBadge ? (
          <div className="pointer-events-none absolute top-2 left-2 sm:top-2.5 sm:left-2.5">
            <span className="price-idr tabular-nums inline-flex items-center rounded-full bg-white px-2 py-0.5 font-display text-[9px] font-black tracking-wide text-bakery-orange uppercase shadow-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
              {savings > 0 ? `Hemat ${formatIDR(savings)}` : primaryBadge}
            </span>
          </div>
        ) : null}

        {/* Top-Right In-Cart Qty Indicator */}
        {totalProductQty > 0 ? (
          <div className="pointer-events-none absolute top-2 right-2 sm:top-2.5 sm:right-2.5">
            <span className="price-idr tabular-nums inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-forest px-1.5 text-[11px] font-extrabold text-white shadow-sm sm:h-7 sm:min-w-7 sm:text-xs">
              {totalProductQty}
            </span>
          </div>
        ) : null}
      </div>

      {/* Crisp Centered Card Body on Mobile, Balanced on Desktop */}
      <div className="flex flex-1 flex-col items-center p-2.5 text-center sm:items-start sm:p-3.5 sm:text-left">
        <h3 className="line-clamp-2 font-display text-[13px] font-black leading-snug tracking-tight text-forest uppercase sm:text-[15px]">
          {product.name}
        </h3>

        <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-[var(--text-muted)] sm:text-xs">
          {product.sizeInfo}
        </p>

        <p className="mt-1.5 hidden line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:block">
          {product.shortDescription}
        </p>

        {/* Direct Price & Marketplace Comparison */}
        <div className="mt-auto w-full pt-2.5">
          <div className="flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-0.5 sm:justify-start">
            <span className="price-idr tabular-nums text-sm font-extrabold text-forest sm:text-base">
              {formatIDR(product.directPrice)}
            </span>
            {savings > 0 && product.marketplacePrice ? (
              <span className="price-idr tabular-nums text-[10px] text-[var(--text-muted)] line-through sm:text-xs">
                {formatIDR(product.marketplacePrice)}
              </span>
            ) : null}
          </div>

          {savings > 0 ? (
            <p className="price-idr tabular-nums mt-0.5 hidden text-[11px] font-bold text-leaf sm:block">
              Lebih hemat vs marketplace
            </p>
          ) : null}

          {/* Full-Width Solid Forest Green CTA / Stepper (min 44px touch target) */}
          <div className="mt-2.5">
            {!hasVariants && directCartQty > 0 ? (
              <div className="flex h-11 w-full items-center justify-between overflow-hidden rounded-lg border-2 border-forest bg-sage/50">
                <button
                  type="button"
                  onClick={() => updateQuantity(defaultCartKey, -1)}
                  aria-label={`Kurangi jumlah ${product.name}`}
                  className="inline-flex h-11 w-10 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bakery-orange sm:w-11"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="price-idr tabular-nums min-w-6 text-center text-sm font-extrabold text-forest"
                >
                  {directCartQty}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(defaultCartKey, 1)}
                  aria-label={`Tambah jumlah ${product.name}`}
                  className="inline-flex h-11 w-10 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bakery-orange sm:w-11"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1 rounded-lg bg-forest px-2.5 font-display text-[11px] font-black tracking-wider text-white uppercase transition-colors hover:bg-forest-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange focus-visible:ring-offset-2 sm:gap-1.5 sm:text-xs"
              >
                {hasVariants ? (
                  <>
                    <SlidersHorizontal
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {totalProductQty > 0
                        ? `Varian (${totalProductQty})`
                        : "Pilih Varian"}
                    </span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>Tambah</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
