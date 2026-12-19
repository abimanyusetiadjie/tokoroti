"use client";

import * as React from "react";
import { Plus, Search, SearchX, SlidersHorizontal, X } from "lucide-react";

import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { formatIDR, getMarketplaceSavings } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product } from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";
import { ProductVariantModal } from "@/components/storefront/ProductVariantModal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const POPULAR_SEARCHES = [
  "Bika Ambon",
  "Bolu Marmer",
  "Brownies",
  "Nastar",
  "Rolen",
  "Hampers",
] as const;

const CATEGORY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  PRODUCT_CATEGORIES.map((category) => [category.id, category.shortLabel])
);

export interface ProductSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  availableImageMap: Record<string, boolean>;
}

export function ProductSearchDialog({
  open,
  onOpenChange,
  availableImageMap,
}: ProductSearchDialogProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const addToCart = useJenjuStore((state) => state.addToCart);

  const [query, setQuery] = React.useState("");
  const [variantProduct, setVariantProduct] = React.useState<Product | null>(
    null
  );
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const results = React.useMemo(() => {
    if (!normalizedQuery) {
      return PRODUCTS.slice(0, 6);
    }
    return PRODUCTS.filter((product) => {
      const categoryLabel = (
        CATEGORY_LABEL_MAP[product.category] ?? ""
      ).toLowerCase();
      const variantLabels =
        product.variants?.map((v) => v.label).join(" ").toLowerCase() ?? "";

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.shortDescription.toLowerCase().includes(normalizedQuery) ||
        categoryLabel.includes(normalizedQuery) ||
        variantLabels.includes(normalizedQuery)
      );
    });
  }, [normalizedQuery]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setQuery("");
    }
    onOpenChange(nextOpen);
  };

  const handleProductAction = (product: Product) => {
    const hasVariants = Boolean(product.variants && product.variants.length > 0);
    if (hasVariants) {
      onOpenChange(false);
      setVariantProduct(product);
      return;
    }

    addToCart(
      {
        cartKey: `${product.id}__default`,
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
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
          className="top-3 flex max-h-[84dvh] w-[calc(100%-1.5rem)] max-w-xl translate-y-0 flex-col gap-3 overflow-hidden p-4 data-[state=open]:animate-[jenju-fade-in_150ms_ease-out] data-[state=closed]:animate-[jenju-fade-out_120ms_ease-in] sm:top-1/2 sm:-translate-y-1/2 sm:p-5"
        >
          <DialogHeader className="pr-10">
            <DialogTitle className="font-display text-base font-black tracking-tight text-forest uppercase sm:text-lg">
              Cari Menu Kue Jenju
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Ketik nama kue, rasa, atau hampers untuk langsung menambah ke
              keranjang.
            </DialogDescription>
          </DialogHeader>

          {/* Search Input Box */}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-bakery-orange"
            />
            <input
              ref={inputRef}
              type="text"
              inputMode="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari Bika Ambon, Bolu Marmer, Nastar..."
              aria-label="Cari nama kue Jenju Bakery"
              className="h-12 w-full rounded-xl border-2 border-forest/20 bg-cream/35 pr-11 pl-10 text-sm font-medium text-forest placeholder:text-[var(--text-muted)] transition-colors focus:border-bakery-orange focus:bg-white focus:outline-none"
            />
            {query.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Hapus kata kunci pencarian"
                className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-forest/60 hover:bg-cream hover:text-forest"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Quick Popular Search Chips */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {POPULAR_SEARCHES.map((term) => {
              const isSelected =
                normalizedQuery === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    inputRef.current?.focus();
                  }}
                  className={
                    isSelected
                      ? "shrink-0 cursor-pointer rounded-full bg-forest px-3 py-1.5 text-xs font-bold text-white"
                      : "shrink-0 cursor-pointer rounded-full border border-forest/15 bg-cream/70 px-3 py-1.5 text-xs font-bold text-forest transition-colors hover:bg-cream"
                  }
                >
                  {term}
                </button>
              );
            })}
          </div>

          {/* Live Results List */}
          <div className="min-h-0 flex-1 overflow-y-auto pr-0.5">
            <p className="mb-2 text-[11px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
              {normalizedQuery
                ? `Hasil pencarian (${results.length} kue)`
                : "Rekomendasi Favorit Keluarga"}
            </p>

            {results.length > 0 ? (
              <ul className="space-y-2">
                {results.map((product) => {
                  const hasVariants = Boolean(
                    product.variants && product.variants.length > 0
                  );
                  const savings = getMarketplaceSavings(
                    product.directPrice,
                    product.marketplacePrice
                  );
                  const qtyInCart = isStoreReady
                    ? cart
                        .filter((item) => item.productId === product.id)
                        .reduce((sum, item) => sum + item.quantity, 0)
                    : 0;

                  return (
                    <li
                      key={product.id}
                      className="flex items-center gap-3 rounded-xl border border-forest/10 bg-white p-2.5 transition-colors hover:border-forest/25"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-cream">
                        <ProductImage
                          name={product.name}
                          categoryLabel={
                            CATEGORY_LABEL_MAP[product.category] ?? "Jenju"
                          }
                          placeholder={product.placeholder}
                          src={product.image}
                          hasLocalImage={Boolean(availableImageMap[product.id])}
                          size="sm"
                          aspectClassName="aspect-square"
                          className="h-full w-full"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 font-display text-xs leading-snug font-black tracking-tight text-forest uppercase sm:text-sm">
                          {product.name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
                          <span className="price-idr tabular-nums text-xs font-extrabold text-forest sm:text-sm">
                            {formatIDR(product.directPrice)}
                          </span>
                          {savings > 0 ? (
                            <span className="price-idr tabular-nums text-[10px] font-bold text-leaf">
                              Hemat {formatIDR(savings)}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-secondary)]">
                          {product.sizeInfo}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleProductAction(product)}
                        className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-forest px-3 font-display text-[11px] font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-forest-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                      >
                        {hasVariants ? (
                          <>
                            <SlidersHorizontal
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>
                              {qtyInCart > 0 ? `Varian (${qtyInCart})` : "Varian"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {qtyInCart > 0 ? `Tambah (${qtyInCart})` : "Tambah"}
                            </span>
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-forest/20 bg-cream/40 px-4 py-10 text-center">
                <SearchX
                  className="h-8 w-8 text-bakery-orange"
                  aria-hidden="true"
                />
                <p className="mt-2 font-display text-sm font-black text-forest uppercase">
                  Kue Tidak Ditemukan
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Coba kata kunci seperti &ldquo;Bika Ambon&rdquo;,
                  &ldquo;Bolu&rdquo;, atau &ldquo;Nastar&rdquo;.
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <ProductVariantModal
        product={variantProduct}
        open={variantProduct !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            setVariantProduct(null);
          }
        }}
        hasLocalImage={
          variantProduct ? Boolean(availableImageMap[variantProduct.id]) : false
        }
      />
    </>
  );
}
