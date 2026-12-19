"use client";

import { Minus, Plus } from "lucide-react";

import { PRODUCT_CATEGORIES } from "@/data/products";
import { formatIDR } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product, ProductBadge } from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";

const CATEGORY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  PRODUCT_CATEGORIES.map((category) => [category.id, category.shortLabel])
);

function getQuietEditorialStamp(badges?: ProductBadge[]): string | null {
  if (!badges || badges.length === 0) {
    return null;
  }
  if (badges.includes("Best Seller")) {
    return "Best Seller";
  }
  if (badges.includes("Hampers")) {
    return "Hampers";
  }
  if (badges.includes("Rekomendasi Owner")) {
    return "Pilihan Chef";
  }
  return null;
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
  const editorialStamp = getQuietEditorialStamp(product.badges);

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
    <article className="group flex h-full min-w-0 flex-col">
      {/* Frameless 4:5 Editorial Food Photograph */}
      <div className="relative overflow-hidden rounded-[2px] bg-[var(--bg-placeholder)]">
        <div
          className={cn("w-full", hasVariants && "cursor-pointer")}
          onClick={hasVariants ? handleCardInspect : undefined}
        >
          <ProductImage
            name={product.name}
            categoryLabel={categoryLabel}
            placeholder={product.placeholder}
            src={product.image}
            hasLocalImage={hasLocalImage}
            aspectClassName="aspect-[4/5]"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Whisper-Quiet Top-Left Editorial Tag (No noisy badges) */}
        {editorialStamp ? (
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[#F9F6F0]/92 px-2.5 py-1 text-[9px] font-semibold tracking-[0.18em] text-[#1E1611] uppercase backdrop-blur-xs">
            {editorialStamp}
          </span>
        ) : null}

        {/* Minimalist Floating Quick-Add / Stepper over Bottom-Right Corner */}
        <div className="absolute right-2.5 bottom-2.5 z-10">
          {totalProductQty === 0 ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              aria-label={
                hasVariants
                  ? `Pilih varian ${product.name}`
                  : `Tambah ${product.name} ke keranjang`
              }
              className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-[2px] bg-[#F9F6F0]/95 px-3 text-xs font-semibold tracking-[0.1em] text-[#1E1611] uppercase shadow-sm backdrop-blur-xs transition-all duration-200 hover:bg-[#1E1611] hover:text-[#FAF6EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">
                {hasVariants ? "Pilih" : "Tambah"}
              </span>
            </button>
          ) : (
            <div className="flex items-center overflow-hidden rounded-[2px] bg-[#191410]/95 text-[#FAF6EF] shadow-md backdrop-blur-xs">
              <button
                type="button"
                onClick={handleDecrement}
                aria-label={`Kurangi jumlah ${product.name}`}
                className="inline-flex h-11 w-10 cursor-pointer items-center justify-center transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8935E] sm:w-11"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="price-idr tabular-nums min-w-7 text-center text-xs font-semibold"
              >
                {totalProductQty}
              </span>
              <button
                type="button"
                onClick={handleIncrement}
                aria-label={`Tambah jumlah ${product.name}`}
                className="inline-flex h-11 w-10 cursor-pointer items-center justify-center transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8935E] sm:w-11"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Clean Gallery Typography Below Photograph */}
      <div className="flex flex-1 flex-col pt-3.5">
        {hasVariants ? (
          <button
            type="button"
            onClick={handleCardInspect}
            className="cursor-pointer text-left focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="line-clamp-2 font-display text-lg font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-caramel)] sm:text-[21px]">
              {product.name}
            </h3>
          </button>
        ) : (
          <h3 className="line-clamp-2 font-display text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-[21px]">
            {product.name}
          </h3>
        )}

        {/* Quiet Size / Variant Metadata */}
        <p className="mt-1 line-clamp-1 text-[11px] text-[var(--text-secondary)] sm:text-xs">
          {product.sizeInfo ?? categoryLabel}
          {hasVariants && product.variants
            ? ` · ${product.variants.length} varian`
            : ""}
        </p>

        {/* Dignified Price Row */}
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="price-idr tabular-nums text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
            {hasPriceRange ? "Mulai " : ""}
            {formatIDR(product.directPrice)}
          </span>
          {savings > 0 && product.marketplacePrice !== undefined ? (
            <span className="price-idr tabular-nums text-[11px] text-[var(--text-muted)] line-through sm:text-xs">
              {formatIDR(product.marketplacePrice)}
            </span>
          ) : null}
        </div>

        {/* Quiet Direct Savings / Variant Switcher Footnote */}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[11px]">
          {savings > 0 ? (
            <span className="price-idr tabular-nums font-medium text-[var(--wa-green)]">
              Hemat {formatIDR(savings)} direct
            </span>
          ) : (
            <span className="text-[var(--text-muted)]">Harga langsung dapur</span>
          )}

          {hasVariants && totalProductQty > 0 ? (
            <button
              type="button"
              onClick={() => onOpenVariantModal(product)}
              className="cursor-pointer font-medium text-[var(--accent-caramel)] underline underline-offset-2 hover:text-[var(--text-primary)]"
            >
              Ubah varian
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
