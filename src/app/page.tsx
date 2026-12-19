import fs from "node:fs";
import path from "node:path";

import { getAvailableProductImageMap } from "@/lib/product-images.server";
import { JsonLdSchema } from "@/components/shared/JsonLdSchema";
import { BrandStorySection } from "@/components/storefront/BrandStorySection";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { FloatingCartBar } from "@/components/storefront/FloatingCartBar";
import { HeroSection } from "@/components/storefront/HeroSection";
import { HowToOrderSection } from "@/components/storefront/HowToOrderSection";
import { LocationFooter } from "@/components/storefront/LocationFooter";
import { Navbar } from "@/components/storefront/Navbar";
import { SignatureCollection } from "@/components/storefront/SignatureCollection";
import { StorefrontCatalogShell } from "@/components/storefront/StorefrontCatalogShell";
import { TrustBar } from "@/components/storefront/TrustBar";

export default function HomePage() {
  const availableImageMap = getAvailableProductImageMap();
  const hasHeroImage = fs.existsSync(
    path.join(process.cwd(), "public/images/editorial/hero-bika-ambon.webp")
  );

  return (
    <div className="flex min-h-dvh flex-col bg-stone-50">
      <JsonLdSchema />
      <Navbar />

      <main className="min-w-0 flex-1">
        <HeroSection hasHeroImage={hasHeroImage} />
        <TrustBar />
        <SignatureCollection availableImageMap={availableImageMap} />
        <StorefrontCatalogShell availableImageMap={availableImageMap} />
        <HowToOrderSection />
        <BrandStorySection />
      </main>

      <LocationFooter />

      {/* Client-Only Hydrated Cart Surfaces */}
      <FloatingCartBar />
      <CartDrawer availableImageMap={availableImageMap} />
    </div>
  );
}
