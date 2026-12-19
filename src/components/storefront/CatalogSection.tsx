"use client";

import * as React from "react";
import { RotateCcw, SearchX } from "lucide-react";

import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import type { Product } from "@/types";
import {
  CategoryTabs,
  type CategoryFilterValue,
} from "@/components/storefront/CategoryTabs";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductVariantModal } from "@/components/storefront/ProductVariantModal";
import { Button } from "@/components/ui/button";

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

  const categoryCounts = React.useMemo<Record<CategoryFilterValue, number>>(
    () => ({
      all: PRODUCTS.length,
      "bika-ambon": PRODUCTS.filter((p) => p.category === "bika-ambon").length,
      "aneka-bolu": PRODUCTS.filter((p) => p.category === "aneka-bolu").length,
      "brownies-lapis": PRODUCTS.filter((p) => p.category === "brownies-lapis")
        .length,
      "rolen-roti": PRODUCTS.filter((p) => p.category === "rolen-roti").length,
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

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (category) => category.id === activeCategory
  );

  return (
    <section
      id="katalog"
      aria-labelledby="catalog-heading"
      className="scroll-mt-24 bg-white pb-16"
    >
      {/* Centered Family-Friendly Catalog Title */}
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-6 text-center sm:px-6 sm:pt-16 lg:px-8">
        <span className="inline-flex items-center rounded-full bg-sage px-3.5 py-1 font-display text-[11px] font-extrabold tracking-widest text-leaf uppercase">
          28 Pilihan Kue Rumahan
        </span>
        <h2
          id="catalog-heading"
          className="mt-3 font-display text-3xl font-black tracking-tight text-forest uppercase sm:text-4xl"
        >
          Menu Kue Dapur Jenju
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
          {activeCategoryMeta
            ? activeCategoryMeta.description
            : "Semua kue dipanggang baru setiap pagi. Pilih kue kesukaan keluarga, atur jumlahnya, lalu pesan cepat via WhatsApp."}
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

      {/* Product Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 sm:pt-9 lg:px-8">
        <div className="mb-5 flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
          <p className="price-idr tabular-nums">
            Menampilkan{" "}
            <span className="font-extrabold text-forest">
              {filteredProducts.length}
            </span>{" "}
            dari {PRODUCTS.length} kue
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

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-9 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={CATEGORY_LABEL_MAP[product.category] ?? "Menu"}
                hasLocalImage={Boolean(availableImageMap[product.id])}
                onOpenVariants={(item) => setSelectedProduct(item)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-forest/20 bg-cream/50 px-6 py-14 text-center">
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
