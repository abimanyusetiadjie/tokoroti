import { JsonLdSchema } from "@/components/shared/JsonLdSchema";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { CommunitySection } from "@/components/storefront/CommunitySection";
import { FloatingCartBar } from "@/components/storefront/FloatingCartBar";
import { FloatingWhatsAppButton } from "@/components/storefront/FloatingWhatsAppButton";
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
      <Navbar availableImageMap={availableImageMap} />
      <MarqueeTicker variant="fresh" />

      <main className="pb-24 sm:pb-0">
        <StorefrontCatalogShell availableImageMap={availableImageMap} />
        <TestimonialsPressSection />
        <CommunitySection />
      </main>

      <LocationFooter />
      <FloatingCartBar />
      <FloatingWhatsAppButton />
      <CartDrawer availableImageMap={availableImageMap} />
    </div>
  );
}
