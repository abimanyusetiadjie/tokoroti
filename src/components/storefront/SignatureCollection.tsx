"use client";

import * as React from "react";
import { ArrowRight, Plus } from "lucide-react";

import { getProductById } from "@/data/products";
import { formatIDR } from "@/lib/formatters";
import { useJenjuStore } from "@/store/useJenjuStore";
import type { Product } from "@/types";
import { ProductImage } from "@/components/shared/ProductImage";
import { ProductVariantModal } from "@/components/storefront/ProductVariantModal";

interface SignatureItemConfig {
  productId: string;
  editorialIndex: string;
  editorialSubtitle: string;
  tastingNote: string;
}

const SIGNATURE_ITEMS: readonly SignatureItemConfig[] = [
  {
    productId: "bika-sedang",
    editorialIndex: "01 — Signature Icon",
    editorialSubtitle: "Bika Ambon Medan · 17×17 cm",
    tastingNote:
      "Sarang lembut keemasan beraroma daun jeruk dan serai alami — ikon yang membesarkan dapur kami sejak 2015.",
  },
  {
    productId: "bolu-marmer",
    editorialIndex: "02 — Heritage Classic",
    editorialSubtitle: "Bolu Marmer Mentega · 20 cm",
    tastingNote:
      "Pusaran coklat klasik dan mentega premium dengan tekstur lembap yang hangat di setiap potongan sore hari.",
  },
  {
    productId: "hampers-natal",
    editorialIndex: "03 — Seasonal Gifting",
    editorialSubtitle: "Hampers Premium · Box Pita Satin",
    tastingNote:
      "Hantaran berkelas siap kirim dengan kartu ucapan personal — elegan untuk keluarga, kolega, maupun klien.",
  },
] as const;

export interface SignatureCollectionProps {
  availableImageMap: Record<string, boolean>;
}

export function SignatureCollection({
  availableImageMap,
}: SignatureCollectionProps) {
  const addToCart = useJenjuStore((state) => state.addToCart);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(
    null
  );
  const [modalOpen, setModalOpen] = React.useState(false);

  const resolvedSignatures = React.useMemo(() => {
    return SIGNATURE_ITEMS.map((entry) => {
      const product = getProductById(entry.productId);
      return product ? { ...entry, product } : null;
    }).filter(
      (
        item
      ): item is SignatureItemConfig & { product: Product } => item !== null
    );
  }, []);

  const handleAction = (product: Product) => {
    if (product.variants && product.variants.length > 0) {
      setSelectedProduct(product);
      setModalOpen(true);
      return;
    }

    addToCart({
      cartKey: `${product.id}__default`,
      productId: product.id,
      name: product.name,
      unitPrice: product.directPrice,
      marketplaceUnitPrice: product.marketplacePrice,
      image: product.image,
      placeholder: product.placeholder,
      stockItemId: product.stockItemId,
    });
  };

  return (
    <section
      aria-labelledby="signature-collection-heading"
      className="bg-[var(--bg-cream)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Quiet Editorial Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
            Kurasi Andalan Dapur
          </p>
          <h2
            id="signature-collection-heading"
            className="mt-2.5 font-display text-3xl font-normal tracking-tight text-[var(--text-primary)] sm:text-5xl"
          >
            Tiga Karya{" "}
            <em className="italic text-[var(--accent-caramel)]">
              Paling Dicintai
            </em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Dipilih ribuan pelanggan setia dari Tangerang hingga Jabodetabek
            sebagai sajian keluarga dan bingkisan istimewa.
          </p>
        </div>

        {/* 3-Column Editorial Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 md:grid-cols-3 md:gap-8 lg:gap-10">
          {resolvedSignatures.map(({ product, editorialIndex, editorialSubtitle, tastingNote }) => (
            <article key={product.id} className="group flex flex-col">
              <div
                onClick={() => handleAction(product)}
                className="relative cursor-pointer overflow-hidden rounded-[2px] bg-[var(--bg-placeholder)]"
              >
                <ProductImage
                  name={product.name}
                  categoryLabel={editorialSubtitle}
                  placeholder={product.placeholder}
                  src={product.image}
                  hasLocalImage={Boolean(availableImageMap[product.id])}
                  aspectClassName="aspect-[4/5]"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--accent-gold)] uppercase">
                  {editorialIndex}
                </p>

                <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-caramel)]">
                  {product.name}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {tastingNote}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[var(--border-warm)] pt-4 mt-5">
                  <div>
                    <p className="price-idr tabular-nums text-sm font-semibold text-[var(--text-primary)]">
                      Mulai {formatIDR(product.directPrice)}
                    </p>
                    {product.marketplacePrice &&
                    product.marketplacePrice > product.directPrice ? (
                      <p className="price-idr tabular-nums text-[11px] text-[var(--wa-green)]">
                        Hemat {formatIDR(product.marketplacePrice - product.directPrice)} pesan langsung
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAction(product)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 border-b border-[var(--text-primary)] pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-caramel)] hover:text-[var(--accent-caramel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pesan</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet Link to Full 28-SKU Collection */}
        <div className="mt-12 text-center">
          <a
            href="#katalog"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Lihat Seluruh 28 Pilihan Kue</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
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
