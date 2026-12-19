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
        "sticky z-30 border-y border-[var(--border-warm)] bg-[var(--bg-cream)]/95 backdrop-blur-md",
        IS_DEMO_MODE ? "top-16 sm:top-[114px]" : "top-16 sm:top-[74px]"
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
        {/* Minimalist Underline Editorial Tabs */}
        <div
          role="tablist"
          aria-label="Kategori menu kue Jenju Bakery"
          className="no-scrollbar flex min-w-0 items-center gap-5 overflow-x-auto sm:gap-6 lg:gap-7"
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
                  "relative inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-1.5 border-b-2 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]",
                  isActive
                    ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                    : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <span>{tab.label}</span>
                <sup className="price-idr tabular-nums text-[10px] font-medium text-[var(--accent-gold)]">
                  {count}
                </sup>
              </button>
            );
          })}
        </div>

        {/* Hairline Minimal Search Input */}
        <div className="relative w-full shrink-0 pb-2.5 lg:w-60 lg:pb-0">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] lg:-translate-y-1/2"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari kue atau varian..."
            aria-label="Cari nama kue"
            className="h-11 w-full border-b border-[var(--border-warm)] bg-transparent pr-10 pl-7 text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--text-primary)] focus:outline-none sm:text-sm"
          />
          {searchQuery.length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus kata pencarian"
              className="absolute top-0 right-0 inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
