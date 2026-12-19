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
        label: "Semua Menu Segar",
        description:
          "28 pilihan Bika Ambon Medan, aneka bolu, brownies, rolen, roti lembut, hingga hampers premium langsung dari dapur kami.",
      };
    }
    const found = PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategory);
    return {
      label: found?.label ?? "Katalog Menu",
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
      className="scroll-mt-20 pb-16 sm:scroll-mt-28 sm:pb-24"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-7xl px-4 pt-4 pb-5 sm:px-6 sm:pt-6 sm:pb-6 lg:px-8">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--accent-caramel)] uppercase">
              Katalog Langsung Dapur Jenju
            </p>
            <h2
              id="catalog-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {activeCategoryMeta.label}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
              {activeCategoryMeta.description}
            </p>
          </div>

          <p className="price-idr tabular-nums shrink-0 text-xs font-semibold text-[var(--text-secondary)]">
            Menampilkan{" "}
            <span className="font-bold text-[var(--text-primary)]">
              {filteredProducts.length}
            </span>{" "}
            dari {PRODUCTS.length} kue
          </p>
        </div>
      </div>

      {/* Sticky Category Tabs + Search */}
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        categoryCounts={categoryCounts}
      />

      {/* Responsive Product Grid (2 col mobile -> 3 col tablet -> 4 col desktop) */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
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
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
              Kue yang dicari belum ditemukan
            </h3>
            <p className="mt-1 max-w-md text-sm text-[var(--text-secondary)]">
              Coba kata kunci lain seperti &ldquo;Bika Ambon&rdquo;,
              &ldquo;Bolu Marmer&rdquo;, atau tampilkan seluruh kategori menu
              kami.
            </p>
            <Button
              variant="outline"
              size="default"
              onClick={handleResetFilters}
              className="mt-5"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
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
