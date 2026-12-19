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
  const [modalOpen, setModalOpen] = React.useState<boolean>(false);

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
      if (!product.isAvailable) {
        return false;
      }

      if (activeCategory !== "all" && product.category !== activeCategory) {
        return false;
      }

      if (normalizedQuery.length > 0) {
        const nameMatch = product.name.toLowerCase().includes(normalizedQuery);
        const descMatch = product.shortDescription
          .toLowerCase()
          .includes(normalizedQuery);
        const variantMatch =
          product.variants?.some((variant) =>
            variant.label.toLowerCase().includes(normalizedQuery)
          ) ?? false;

        return nameMatch || descMatch || variantMatch;
      }

      return true;
    });
  }, [activeCategory, normalizedQuery]);

  const activeCategoryMeta = React.useMemo(() => {
    if (activeCategory === "all") {
      return {
        label: "Koleksi Lengkap",
        description:
          "Seluruh 28 kreasi Bika Ambon Medan, aneka bolu lembut, brownies, rolen, hingga hampers — dipanggang segar setiap pagi.",
      };
    }
    const found = PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategory);
    return {
      label: found?.label ?? "Koleksi Menu",
      description:
        found?.description ??
        "Pilihan kue segar rumahan halal dan tanpa pengawet.",
    };
  }, [activeCategory]);

  const handleOpenVariantModal = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleResetFilters = () => {
    onCategoryChange("all");
    onSearchChange("");
  };

  return (
    <section
      id="katalog"
      aria-labelledby="catalog-heading"
      className="scroll-mt-20 bg-[var(--bg-cream)] pt-16 pb-20 sm:scroll-mt-28 sm:pt-24 sm:pb-28"
    >
      {/* Poised Editorial Section Header */}
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
              La Carte · Katalog Langsung Dapur
            </p>
            <h2
              id="catalog-heading"
              className="mt-2 font-display text-3xl font-normal tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              {activeCategoryMeta.label}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeCategoryMeta.description}
            </p>
          </div>

          <p className="price-idr tabular-nums shrink-0 text-xs font-medium tracking-[0.06em] text-[var(--text-secondary)]">
            {filteredProducts.length} dari {PRODUCTS.length} sajian
          </p>
        </div>
      </div>

      {/* Sticky Minimalist Underline Category Bar */}
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        categoryCounts={categoryCounts}
      />

      {/* Airy Frameless Patisserie Gallery Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                hasLocalImage={Boolean(availableImageMap[product.id])}
                onOpenVariantModal={handleOpenVariantModal}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border border-[var(--border-warm)] bg-[var(--bg-surface)] px-6 py-16 text-center">
            <SearchX
              className="h-7 w-7 stroke-[1.5] text-[var(--accent-gold)]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-2xl font-medium text-[var(--text-primary)]">
              Sajian yang dicari belum ditemukan
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">
              Coba kata kunci lain seperti &ldquo;Bika Ambon&rdquo;,
              &ldquo;Bolu Marmer&rdquo;, atau tampilkan seluruh menu kami.
            </p>
            <Button
              variant="outline"
              size="default"
              onClick={handleResetFilters}
              className="mt-6 text-xs tracking-[0.14em] uppercase"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tampilkan Semua Menu</span>
            </Button>
          </div>
        )}
      </div>

      {/* Single Shared Variant Modal */}
      <ProductVariantModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
        hasLocalImage={
          selectedProduct ? Boolean(availableImageMap[selectedProduct.id]) : false
        }
      />
    </section>
  );
}
