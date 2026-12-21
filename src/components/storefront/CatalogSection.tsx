"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { ChevronDown, ChevronUp, RotateCcw, SearchX } from "lucide-react";

import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import type { Product } from "@/types";
import {
  CategoryTabs,
  type CategoryFilterValue,
} from "@/components/storefront/CategoryTabs";
import { ProductCard } from "@/components/storefront/ProductCard";
import { Button } from "@/components/ui/button";

const DynamicProductVariantModal = dynamic(
  () =>
    import("@/components/storefront/ProductVariantModal").then(
      (mod) => mod.ProductVariantModal
    ),
  { ssr: false }
);

const INITIAL_VISIBLE_COUNT = 4;
const LOAD_MORE_STEP = 8;

const CATEGORY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  PRODUCT_CATEGORIES.map((category) => [category.id, category.shortLabel])
);

export interface CatalogSectionProps {
  activeCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  availableImageMap: Record<string, boolean>;
}

export function CatalogSection({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  availableImageMap,
}: CatalogSectionProps) {
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(
    null
  );
  const [limitState, setLimitState] = React.useState<{
    category: CategoryFilterValue;
    count: number;
  }>({
    category: activeCategory,
    count: INITIAL_VISIBLE_COUNT,
  });

  const currentLimit =
    limitState.category === activeCategory
      ? limitState.count
      : INITIAL_VISIBLE_COUNT;

  const categoryCounts = React.useMemo<Record<CategoryFilterValue, number>>(
    () => ({
      all: PRODUCTS.length,
      "bika-ambon": PRODUCTS.filter((p) => p.category === "bika-ambon").length,
      "aneka-bolu": PRODUCTS.filter((p) => p.category === "aneka-bolu").length,
      "brownies-lapis": PRODUCTS.filter((p) => p.category === "brownies-lapis")
        .length,
      "bolen-roti": PRODUCTS.filter((p) => p.category === "bolen-roti").length,
      "hampers-kue-kering": PRODUCTS.filter(
        (p) => p.category === "hampers-kue-kering"
      ).length,
    }),
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = React.useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }

      const variantText =
        product.variants?.map((v) => v.label).join(" ").toLowerCase() ?? "";

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.shortDescription.toLowerCase().includes(normalizedQuery) ||
        variantText.includes(normalizedQuery)
      );
    });
  }, [activeCategory, normalizedQuery]);

  // Show all matching items immediately when searching; otherwise cap progressively to avoid scroll fatigue
  const visibleProducts = normalizedQuery
    ? filteredProducts
    : filteredProducts.slice(0, currentLimit);

  const remainingCount = Math.max(
    0,
    filteredProducts.length - visibleProducts.length
  );
  const nextBatchSize = Math.min(LOAD_MORE_STEP, remainingCount);
  const isExpanded =
    !normalizedQuery &&
    filteredProducts.length > INITIAL_VISIBLE_COUNT &&
    visibleProducts.length > INITIAL_VISIBLE_COUNT;

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (category) => category.id === activeCategory
  );

  const handleLoadMore = () => {
    setLimitState({
      category: activeCategory,
      count: currentLimit + LOAD_MORE_STEP,
    });
  };

  const handleShowAll = () => {
    setLimitState({
      category: activeCategory,
      count: filteredProducts.length,
    });
  };

  const handleCollapse = () => {
    setLimitState({
      category: activeCategory,
      count: INITIAL_VISIBLE_COUNT,
    });
    document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="katalog"
      aria-labelledby="catalog-heading"
      className="scroll-mt-24 bg-white pb-12 sm:pb-16"
    >
      {/* Centered Family-Friendly Catalog Title */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-5 text-center sm:px-6 sm:pt-14 sm:pb-6 lg:px-8">
        <span className="inline-flex items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase">
          {PRODUCTS.length} Pilihan Kue Rumahan
        </span>
        <h2
          id="catalog-heading"
          className="mt-3 font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
        >
          Menu Kue Dapur Jenju
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
          {activeCategoryMeta
            ? activeCategoryMeta.description
            : "Pilih kategori atau cari nama kue kesukaan keluarga, lalu pesan cepat via WhatsApp."}
        </p>
      </div>

      {/* Sticky Category Tabs + Search */}
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        categoryCounts={categoryCounts}
      />

      {/* Compact Product Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mb-4 flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
          <p className="price-idr tabular-nums">
            Menampilkan{" "}
            <span className="font-extrabold text-forest">
              {visibleProducts.length}
            </span>{" "}
            dari {filteredProducts.length} kue
          </p>
          {activeCategory !== "all" || normalizedQuery ? (
            <button
              type="button"
              onClick={() => {
                onCategoryChange("all");
                onSearchChange("");
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-display text-xs font-extrabold tracking-wide text-bakery-orange uppercase hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          ) : null}
        </div>

        {visibleProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 lg:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryLabel={CATEGORY_LABEL_MAP[product.category] ?? "Menu"}
                  hasLocalImage={Boolean(availableImageMap[product.id])}
                  onOpenVariants={(item) => setSelectedProduct(item)}
                />
              ))}
            </div>

            {/* Progressive Load More / Show All / Collapse Controls */}
            {remainingCount > 0 || isExpanded ? (
              <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:mt-9 sm:flex-row">
                {remainingCount > 0 ? (
                  <>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleLoadMore}
                      className="w-full font-display text-xs font-black tracking-widest uppercase sm:w-auto sm:min-w-[230px]"
                    >
                      <span>Tampilkan +{nextBatchSize} Kue Lagi</span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </Button>

                    {remainingCount > LOAD_MORE_STEP ? (
                      <button
                        type="button"
                        onClick={handleShowAll}
                        className="inline-flex min-h-10 cursor-pointer items-center justify-center px-3 font-display text-xs font-extrabold tracking-wider text-bakery-orange uppercase hover:underline"
                      >
                        Lihat Semua ({filteredProducts.length} Kue)
                      </button>
                    ) : null}
                  </>
                ) : null}

                {isExpanded ? (
                  <button
                    type="button"
                    onClick={handleCollapse}
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1 px-3 font-display text-xs font-extrabold tracking-wider text-forest/70 uppercase transition-colors hover:text-forest"
                  >
                    <span>Ringkas Menu</span>
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            ) : null}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-forest/20 bg-cream/50 px-6 py-12 text-center">
            <SearchX
              className="h-10 w-10 text-bakery-orange"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-display text-lg font-extrabold text-forest uppercase">
              Kue Tidak Ditemukan
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[var(--text-secondary)]">
              Coba kata kunci lain seperti &ldquo;Bika Ambon&rdquo;,
              &ldquo;Marmer&rdquo;, atau &ldquo;Nastar&rdquo;.
            </p>
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                onCategoryChange("all");
                onSearchChange("");
              }}
              className="mt-4 font-display tracking-wider uppercase"
            >
              Tampilkan Semua Menu
            </Button>
          </div>
        )}
      </div>

      {/* Variant Selector Modal */}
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
