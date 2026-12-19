import { getAvailableProductImageMap } from "@/lib/product-images.server";
import { JsonLdSchema } from "@/components/shared/JsonLdSchema";
import { BrandStorySection } from "@/components/storefront/BrandStorySection";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { FloatingCartBar } from "@/components/storefront/FloatingCartBar";
import { HeroSection } from "@/components/storefront/HeroSection";
import { LocationFooter } from "@/components/storefront/LocationFooter";
import { Navbar } from "@/components/storefront/Navbar";
import { StorefrontCatalogShell } from "@/components/storefront/StorefrontCatalogShell";
import { TrustBar } from "@/components/storefront/TrustBar";

export default function HomePage() {
  const availableImageMap = getAvailableProductImageMap();

  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLdSchema />
      <Navbar />

      <main className="min-w-0 flex-1">
        <HeroSection hasHeroImage={Boolean(availableImageMap["bika-sedang"])} />
        <TrustBar />
        <StorefrontCatalogShell availableImageMap={availableImageMap} />
        <BrandStorySection />
      </main>

      <LocationFooter />

      {/* Client-Only Hydrated Cart Surfaces */}
      <FloatingCartBar />
      <CartDrawer availableImageMap={availableImageMap} />
    </div>
  );
}
