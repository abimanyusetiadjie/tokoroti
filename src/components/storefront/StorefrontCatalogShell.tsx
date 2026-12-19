"use client";

import * as React from "react";

import { useJenjuStore } from "@/store/useJenjuStore";
import { CatalogSection } from "@/components/storefront/CatalogSection";
import type { CategoryFilterValue } from "@/components/storefront/CategoryTabs";
import { HampersBanner } from "@/components/storefront/HampersBanner";
import { HeroSection } from "@/components/storefront/HeroSection";
import { MarqueeTicker } from "@/components/storefront/MarqueeTicker";
import { MobileCategoryRail } from "@/components/storefront/MobileCategoryRail";
import { OccasionsSection } from "@/components/storefront/OccasionsSection";
import { SignatureCollection } from "@/components/storefront/SignatureCollection";
import { TrustBar } from "@/components/storefront/TrustBar";

export interface StorefrontCatalogShellProps {
  availableImageMap: Record<string, boolean>;
}

export function StorefrontCatalogShell({
  availableImageMap,
}: StorefrontCatalogShellProps) {
  const activeCategory = useJenjuStore((state) => state.selectedCategory);
  const setActiveCategory = useJenjuStore((state) => state.setSelectedCategory);
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  const handleJumpToCategory = (category: CategoryFilterValue) => {
    setActiveCategory(category);
    setSearchQuery("");
    const catalogElement = document.getElementById("katalog");
    catalogElement?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <MobileCategoryRail onSelectCategory={handleJumpToCategory} />
      <HeroSection />
      <SignatureCollection availableImageMap={availableImageMap} />
      <OccasionsSection onSelectCategory={handleJumpToCategory} />
      <TrustBar />
      <MarqueeTicker variant="heritage" />
      <CatalogSection
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        availableImageMap={availableImageMap}
      />
      <HampersBanner
        onSelectHampersCategory={() =>
          handleJumpToCategory("hampers-kue-kering")
        }
      />
    </>
  );
}
