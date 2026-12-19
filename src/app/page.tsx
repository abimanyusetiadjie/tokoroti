import { JsonLdSchema } from "@/components/shared/JsonLdSchema";
import { BrandStorySection } from "@/components/storefront/BrandStorySection";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { FloatingCartBar } from "@/components/storefront/FloatingCartBar";
import { HeroSection } from "@/components/storefront/HeroSection";
import { HowToOrderSection } from "@/components/storefront/HowToOrderSection";
import { LocationFooter } from "@/components/storefront/LocationFooter";
import { MarqueeTicker } from "@/components/storefront/MarqueeTicker";
import { Navbar } from "@/components/storefront/Navbar";
import { StorefrontCatalogShell } from "@/components/storefront/StorefrontCatalogShell";
import { TestimonialsPressSection } from "@/components/storefront/TestimonialsPressSection";
import { getAvailableProductImageMap } from "@/lib/product-images.server";

export default function HomePage() {
  const availableImageMap = getAvailableProductImageMap();

  return (
    <div className="min-h-dvh bg-white text-forest">
      <JsonLdSchema />
      <Navbar />
      <MarqueeTicker variant="fresh" />

      <main className="pb-24 sm:pb-0">
        <HeroSection />
        <StorefrontCatalogShell availableImageMap={availableImageMap} />
        <TestimonialsPressSection />
        <HowToOrderSection />
        <BrandStorySection />
      </main>

      <LocationFooter />
      <FloatingCartBar />
      <CartDrawer availableImageMap={availableImageMap} />
    </div>
  );
}
