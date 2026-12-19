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
        label: "Menu Kue Jenju Bakery",
        description:
          "Pilih Bika Ambon Medan, aneka bolu, brownies, rolen, roti lembut, dan hampers — dipanggang segar setiap pagi.",
      };
    }
    const found = PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategory);
    return {
      label: found?.label ?? "Menu Kue",
      description:
        found?.description ??
        "Pilihan kue rumahan halal dan tanpa bahan pengawet.",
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
      className="scroll-mt-20 bg-stone-50 pb-14 sm:scroll-mt-28 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="catalog-heading"
              className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
            >
              {activeCategoryMeta.label}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              {activeCategoryMeta.description}
            </p>
          </div>

          <p className="price-idr tabular-nums shrink-0 text-xs font-medium text-stone-500">
            Menampilkan{" "}
            <span className="font-bold text-stone-900">
              {filteredProducts.length}
            </span>{" "}
            dari {PRODUCTS.length} produk
          </p>
        </div>
      </div>

      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        categoryCounts={categoryCounts}
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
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
          <div className="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-white px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-500">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-stone-900">
              Kue tidak ditemukan
            </h3>
            <p className="mt-1 max-w-md text-sm text-stone-600">
              Coba kata kunci lain seperti &ldquo;Bika Ambon&rdquo;, &ldquo;Bolu
              Marmer&rdquo;, atau tampilkan semua menu.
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
