"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";

import { getProductById } from "@/data/products";
import type { Product } from "@/types";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductVariantModal } from "@/components/storefront/ProductVariantModal";

const BEST_SELLER_IDS = [
  "bika-sedang",
  "bolu-marmer",
  "bolu-tape",
  "hampers-natal",
] as const;

export interface SignatureCollectionProps {
  availableImageMap: Record<string, boolean>;
}

export function SignatureCollection({
  availableImageMap,
}: SignatureCollectionProps) {
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(
    null
  );
  const [modalOpen, setModalOpen] = React.useState(false);

  const bestSellers = React.useMemo(() => {
    return BEST_SELLER_IDS.map((id) => getProductById(id)).filter(
      (product): product is Product => product !== undefined
    );
  }, []);

  const handleOpenVariantModal = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  return (
    <section
      aria-labelledby="best-sellers-heading"
      className="border-b border-stone-200 bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="best-sellers-heading"
              className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
            >
              Menu Terlaris
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Pilihan favorit yang paling sering dipesan pelanggan Jenju Bakery.
            </p>
          </div>

          <a
            href="#katalog"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900"
          >
            <span>Lihat semua 28 menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              hasLocalImage={Boolean(availableImageMap[product.id])}
              onOpenVariantModal={handleOpenVariantModal}
            />
          ))}
        </div>
      </div>

      <ProductVariantModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
        hasLocalImage={
          selectedProduct ? Boolean(availableImageMap[selectedProduct.id]) : false
        }
      />
    </section>
  );
}
