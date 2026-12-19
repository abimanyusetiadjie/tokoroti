"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, SlidersHorizontal } from "lucide-react";

import { PRODUCTS } from "@/data/products";
import { formatIDR, getMarketplaceSavings } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product } from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";
import { ProductVariantModal } from "@/components/storefront/ProductVariantModal";

const BESTSELLER_IDS = [
  "bika-sedang",
  "bolu-marmer",
  "bolu-karamel",
  "brownies-almond",
  "lapis-surabaya",
  "hampers-natal",
] as const;

export interface SignatureCollectionProps {
  availableImageMap: Record<string, boolean>;
}

export function SignatureCollection({
  availableImageMap,
}: SignatureCollectionProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const addToCart = useJenjuStore((state) => state.addToCart);
  const updateQuantity = useJenjuStore((state) => state.updateQuantity);

  const sliderRef = React.useRef<HTMLDivElement | null>(null);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(
    null
  );

  const featuredProducts = React.useMemo(
    () =>
      BESTSELLER_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is Product => Boolean(p)
      ),
    []
  );

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) {
      return;
    }
    const step = Math.max(300, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="terlaris"
      aria-labelledby="bestsellers-heading"
      className="scroll-mt-36 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Milk Bar-style Centered Bold Uppercase Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="bestsellers-heading"
            className="font-display text-3xl font-black tracking-tight text-forest uppercase sm:text-4xl"
          >
            Menu Terlaris
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Favorit pelanggan Jenju Bakery sejak 2015 — Bika Ambon Medan, Bolu
            Marmer, Brownies Almond, dan paket hampers siap kirim.
          </p>
        </div>

        {/* Horizontal Carousel with Signature Orange Square Navigation Arrows */}
        <div className="relative mt-8 sm:mt-10">
          <button
            type="button"
            onClick={() => scrollSlider("prev")}
            aria-label="Geser menu terlaris ke kiri"
            className="absolute top-[36%] left-0 z-20 hidden h-11 w-11 -translate-x-2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-bakery-orange text-white shadow-md transition-colors hover:bg-bakery-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest md:inline-flex"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollSlider("next")}
            aria-label="Geser menu terlaris ke kanan"
            className="absolute top-[36%] right-0 z-20 hidden h-11 w-11 translate-x-2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-bakery-orange text-white shadow-md transition-colors hover:bg-bakery-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest md:inline-flex"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            ref={sliderRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-5"
          >
            {featuredProducts.map((product) => {
              const hasVariants = Boolean(
                product.variants && product.variants.length > 0
              );
              const savings = getMarketplaceSavings(
                product.directPrice,
                product.marketplacePrice
              );
              const defaultCartKey = `${product.id}__default`;

              const directCartQty = isStoreReady
                ? cart.find((item) => item.cartKey === defaultCartKey)
                    ?.quantity ?? 0
                : 0;
              const totalProductQty = isStoreReady
                ? cart
                    .filter((item) => item.productId === product.id)
                    .reduce((sum, item) => sum + item.quantity, 0)
                : 0;

              const handleQuickAdd = () => {
                if (hasVariants) {
                  setSelectedProduct(product);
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
                <article
                  key={product.id}
                  className="group flex w-[76vw] max-w-[300px] shrink-0 snap-start flex-col sm:w-[272px] lg:w-[288px]"
                >
                  {/* 1:1 Square Warm Cream (#FFF1E0) Milk Bar Photo Tile */}
                  <div className="relative overflow-hidden rounded-2xl bg-cream">
                    <button
                      type="button"
                      onClick={() =>
                        hasVariants
                          ? setSelectedProduct(product)
                          : handleQuickAdd()
                      }
                      aria-label={
                        hasVariants
                          ? `Pilih varian ${product.name}`
                          : `Tambah ${product.name} ke keranjang`
                      }
                      className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bakery-orange"
                    >
                      <ProductImage
                        name={product.name}
                        categoryLabel="Menu Terlaris"
                        placeholder={product.placeholder}
                        src={product.image}
                        hasLocalImage={Boolean(availableImageMap[product.id])}
                        aspectClassName="aspect-square"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </button>

                    {/* Top-Left Milk Bar White Pill Badge with Bold Orange Text */}
                    <div className="pointer-events-none absolute top-3 left-3">
                      <span className="price-idr tabular-nums inline-flex items-center rounded-full bg-white px-3 py-1 font-display text-[11px] font-black tracking-wide text-bakery-orange uppercase shadow-sm">
                        {savings > 0
                          ? `Hemat ${formatIDR(savings)}`
                          : "Best Seller"}
                      </span>
                    </div>

                    {totalProductQty > 0 ? (
                      <div className="pointer-events-none absolute top-3 right-3">
                        <span className="price-idr tabular-nums inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-forest px-2 text-xs font-extrabold text-white shadow-sm">
                          {totalProductQty}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {/* Centered Milk Bar Card Copy + Transparent Rupiah Pricing */}
                  <div className="mt-4 flex flex-1 flex-col items-center text-center">
                    <h3 className="line-clamp-2 font-display text-base font-extrabold tracking-tight text-forest uppercase">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {product.shortDescription}
                    </p>

                    <div className="mt-3 flex items-baseline justify-center gap-2">
                      <span className="price-idr tabular-nums text-base font-extrabold text-forest">
                        {formatIDR(product.directPrice)}
                      </span>
                      {savings > 0 && product.marketplacePrice ? (
                        <span className="price-idr tabular-nums text-xs text-[var(--text-muted)] line-through">
                          {formatIDR(product.marketplacePrice)}
                        </span>
                      ) : null}
                    </div>

                    {/* Full-Width Solid Forest Green Milk Bar-style CTA */}
                    <div className="mt-4 w-full pt-1">
                      {!hasVariants && directCartQty > 0 ? (
                        <div className="flex h-11 w-full items-center justify-between overflow-hidden rounded-lg border-2 border-forest bg-sage/50">
                          <button
                            type="button"
                            onClick={() => updateQuantity(defaultCartKey, -1)}
                            aria-label={`Kurangi ${product.name}`}
                            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-forest hover:text-white"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="price-idr tabular-nums text-sm font-extrabold text-forest">
                            {directCartQty} di keranjang
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(defaultCartKey, 1)}
                            aria-label={`Tambah ${product.name}`}
                            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-forest hover:text-white"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={handleQuickAdd}
                          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-forest px-4 font-display text-xs font-extrabold tracking-widest text-white uppercase transition-colors hover:bg-forest-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange focus-visible:ring-offset-2"
                        >
                          {hasVariants ? (
                            <>
                              <SlidersHorizontal
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>
                                {totalProductQty > 0
                                  ? `Pilih Varian (${totalProductQty})`
                                  : "Pilih Varian"}
                              </span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" aria-hidden="true" />
                              <span>Tambah ke Keranjang</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ProductVariantModal
        product={selectedProduct}
        open={selectedProduct !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProduct(null);
          }
        }}
        hasLocalImage={
          selectedProduct ? Boolean(availableImageMap[selectedProduct.id]) : false
        }
      />
    </section>
  );
}
