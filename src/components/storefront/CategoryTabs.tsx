"use client";

import { Search, X } from "lucide-react";

import { PRODUCT_CATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export type CategoryFilterValue = "all" | ProductCategory;

export interface CategoryTabsProps {
  activeCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryCounts: Record<CategoryFilterValue, number>;
}

export function CategoryTabs({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  categoryCounts,
}: CategoryTabsProps) {
  const tabs: { id: CategoryFilterValue; label: string }[] = [
    { id: "all", label: "Semua" },
    ...PRODUCT_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ];

  return (
    <div
      className={cn(
        "sticky z-30 border-y border-forest/12 bg-white/98 backdrop-blur-md",
        IS_DEMO_MODE ? "top-[52px] sm:top-[96px]" : "top-[52px] sm:top-16"
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-8">
        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Kategori menu Jenju Bakery"
          className="no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0"
        >
          {tabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            const count = categoryCounts[tab.id];

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={cn(
                  "inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-[11px] font-extrabold tracking-wide whitespace-nowrap uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:min-h-10 sm:px-3.5 sm:text-xs",
                  isActive
                    ? "bg-forest text-white shadow-xs"
                    : "border border-forest/15 bg-cream/60 text-forest hover:bg-cream"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "price-idr tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none",
                    isActive
                      ? "bg-bakery-orange text-white"
                      : "bg-white text-forest/75"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full shrink-0 lg:w-64">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-forest/50"
          />
          <input
            id="catalog-search-input"
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari Bika Ambon, Bolu, Nastar..."
            aria-label="Cari nama kue"
            className="h-9 w-full rounded-lg border border-forest/20 bg-white pr-10 pl-9 text-sm text-forest placeholder:text-[var(--text-muted)] transition-colors focus:border-bakery-orange focus:outline-none focus:ring-2 focus:ring-bakery-orange/20 sm:h-10"
          />
          {searchQuery.length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus pencarian"
              className="absolute top-0 right-0 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-r-lg text-forest/50 hover:text-forest sm:h-10 sm:w-10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
