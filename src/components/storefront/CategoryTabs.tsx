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
        IS_DEMO_MODE ? "top-16 sm:top-[104px]" : "top-16"
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:px-8">
        {/* Sticky Horizontal Category Tabs */}
        <div
          role="tablist"
          aria-label="Kategori menu kue Jenju Bakery"
          className="no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0 xl:gap-2"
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
                  "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)] xl:px-4 sm:text-[13px]",
                  isActive
                    ? "bg-[var(--accent-caramel)] text-white shadow-xs"
                    : "border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "price-idr tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg-cream)] text-[var(--text-secondary)]"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lightweight Client-Side Search Box */}
        <div className="relative w-full shrink-0 lg:w-60 xl:w-64">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari Bika Ambon, Bolu, Nastar..."
            aria-label="Cari nama kue"
            className="h-11 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] pr-11 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-caramel)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-caramel)]/25"
          />
          {searchQuery.length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus kata pencarian"
              className="absolute top-0 right-0 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-r-xl text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
