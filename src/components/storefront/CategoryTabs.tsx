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
        "sticky z-30 border-y border-stone-200 bg-white/95 backdrop-blur-md",
        IS_DEMO_MODE ? "top-16 sm:top-[104px]" : "top-16"
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-8">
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
                  "inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 sm:text-sm",
                  isActive
                    ? "bg-amber-800 text-white shadow-2xs"
                    : "border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "price-idr tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-stone-200/80 text-stone-600"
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
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari Bika Ambon, Bolu, Nastar..."
            aria-label="Cari nama kue"
            className="h-10 w-full rounded-lg border border-stone-300 bg-white pr-10 pl-9 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
          />
          {searchQuery.length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus pencarian"
              className="absolute top-0 right-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-r-lg text-stone-400 hover:text-stone-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
