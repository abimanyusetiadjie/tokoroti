"use client";

import * as React from "react";

import { CatalogSection } from "@/components/storefront/CatalogSection";
import type { CategoryFilterValue } from "@/components/storefront/CategoryTabs";
import { HampersBanner } from "@/components/storefront/HampersBanner";

export interface StorefrontCatalogShellProps {
  availableImageMap: Record<string, boolean>;
}

export function StorefrontCatalogShell({
  availableImageMap,
}: StorefrontCatalogShellProps) {
  const [activeCategory, setActiveCategory] =
    React.useState<CategoryFilterValue>("all");
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  const handleSelectHampersCategory = () => {
    setActiveCategory("hampers-kue-kering");
    setSearchQuery("");
    const catalogElement = document.getElementById("katalog");
    catalogElement?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <HampersBanner onSelectHampersCategory={handleSelectHampersCategory} />
      <CatalogSection
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        availableImageMap={availableImageMap}
      />
    </>
  );
}
