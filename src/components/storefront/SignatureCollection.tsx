"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

import { PRODUCTS } from "@/data/products";
import { formatIDR, getMarketplaceSavings } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { Product } from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";
import { CarouselTrackBar } from "@/components/storefront/CarouselTrackBar";

const DynamicProductVariantModal = dynamic(
  () =>
    import("@/components/storefront/ProductVariantModal").then(
      (mod) => mod.ProductVariantModal
    ),
  { ssr: false }
);

const BESTSELLER_IDS = [
  "bolu-marmer",
  "bika-sedang",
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
    const step = Math.max(290, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  // On mobile viewports, start centered on card #1 (Bika Ambon Sedang) so both left & right neighbor cards peek symmetrically
  React.useEffect(() => {
    const el = sliderRef.current;
    if (!el || window.innerWidth >= 768) {
      return;
    }
    const targetCard = el.children[1] as HTMLElement | undefined;
    if (!targetCard) {
      return;
    }

    el.dataset.initScroll = "true";
    el.scrollLeft = Math.max(
      0,
      targetCard.offsetLeft - (el.clientWidth - targetCard.clientWidth) / 2
    );

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        delete el.dataset.initScroll;
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      delete el.dataset.initScroll;
    };
  }, []);

  return (
    <section
      id="terlaris"
      aria-labelledby="bestsellers-heading"
      className="scroll-mt-24 border-t border-forest/8 bg-white py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] sm:px-6 lg:px-10">
        {/* Milk Bar-style Centered Bold Uppercase Header */}
        <div className="mx-auto max-w-md px-5 text-center sm:max-w-2xl">
          <h2
            id="bestsellers-heading"
            className="font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
          >
            Favorit Keluarga
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Pilihan kue rumahan yang paling sering dicari untuk teman minum teh
            sore, suguhan tamu, hingga buah tangan kerabat.
          </p>
        </div>

        {/* Horizontal Carousel: Centered Active Card + Small Symmetrical Left/Right Peeks on Mobile, 4 Cards on Desktop */}
        <div className="relative mt-7 sm:mt-10">
          <button
            type="button"
            onClick={() => scrollSlider("prev")}
            aria-label="Geser menu favorit ke kiri"
            className="absolute top-[36%] left-1 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/35 text-forest/65 ring-1 ring-forest/10 backdrop-blur-[2px] transition-all hover:bg-white/90 hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange md:inline-flex"
          >
            <ChevronLeft className="h-5 w-5 stroke-[2]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollSlider("next")}
            aria-label="Geser menu favorit ke kanan"
            className="absolute top-[36%] right-1 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/35 text-forest/65 ring-1 ring-forest/10 backdrop-blur-[2px] transition-all hover:bg-white/90 hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange md:inline-flex"
          >
            <ChevronRight className="h-5 w-5 stroke-[2]" aria-hidden="true" />
          </button>

          <div
            ref={sliderRef}
            className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[13vw] pb-2 sm:gap-5 sm:px-6 md:px-0"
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
                  className="group flex w-[74vw] max-w-[296px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest/10 sm:w-[272px] md:snap-start lg:w-[288px]"
                >
                  {/* Top 1:1 Square Warm Cream (#FFF1E0) Milk Bar Image Container */}
                  <div className="relative overflow-hidden bg-cream">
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
                        categoryLabel="Favorit Keluarga"
                        placeholder={product.placeholder}
                        src={product.image}
                        hasLocalImage={Boolean(availableImageMap[product.id])}
                        sizes="(max-width: 640px) 74vw, 288px"
                        aspectClassName="aspect-square"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </button>

                    {totalProductQty > 0 ? (
                      <div className="pointer-events-none absolute top-3 right-3">
                        <span className="price-idr tabular-nums inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-forest px-2 text-xs font-extrabold text-white shadow-sm">
                          {totalProductQty}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {/* White Card Body — 100% Centered (Matches Milk Bar Mobile Shot 2b!) */}
                  <div className="flex flex-1 flex-col items-center px-4 pt-4 pb-5 text-center">
                    <h3 className="line-clamp-2 font-display text-[15px] leading-snug font-black tracking-tight text-forest uppercase sm:text-base">
                      {product.name}
                    </h3>

                    <div className="mt-1.5 flex items-baseline justify-center gap-2">
                      {savings > 0 && product.marketplacePrice ? (
                        <span className="price-idr tabular-nums text-xs text-[var(--text-muted)] line-through">
                          {formatIDR(product.marketplacePrice)}
                        </span>
                      ) : null}
                      <span className="price-idr tabular-nums text-base font-extrabold text-forest">
                        {formatIDR(product.directPrice)}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {product.shortDescription}
                    </p>

                    {/* Nearly Full-Width Bold Solid Forest Green CTA Button */}
                    <div className="mt-auto w-full pt-4">
                      {!hasVariants && directCartQty > 0 ? (
                        <div className="flex h-12 w-full items-center justify-between overflow-hidden rounded-lg border-2 border-forest bg-sage/50">
                          <button
                            type="button"
                            onClick={() => updateQuantity(defaultCartKey, -1)}
                            aria-label={`Kurangi ${product.name}`}
                            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-forest hover:text-white"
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
                            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center text-forest transition-colors hover:bg-forest hover:text-white"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={handleQuickAdd}
                          className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-forest px-4 font-display text-xs font-black tracking-widest text-white uppercase transition-colors hover:bg-forest-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange focus-visible:ring-offset-2"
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

          {/* Signature Milk Bar Orange Scrollbar Track on Mobile/Tablet */}
          <div className="px-3 md:hidden">
            <CarouselTrackBar
              scrollRef={sliderRef}
              tone="orange"
              ariaLabelPrefix="Geser daftar favorit keluarga"
            />
          </div>
        </div>
      </div>

      {selectedProduct ? (
        <DynamicProductVariantModal
          product={selectedProduct}
          open={true}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedProduct(null);
            }
          }}
          hasLocalImage={Boolean(availableImageMap[selectedProduct.id])}
        />
      ) : null}
    </section>
  );
}
