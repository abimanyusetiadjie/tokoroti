"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import type { ProductPlaceholderStyle } from "@/types";
import { ProductVisual } from "@/components/shared/ProductVisual";

export interface ProductImageProps {
  name: string;
  categoryLabel: string;
  placeholder: ProductPlaceholderStyle;
  src?: string;
  hasLocalImage?: boolean;
  size?: "sm" | "md" | "lg";
  aspectClassName?: string;
  className?: string;
}

/**
 * ProductImage with dual-layer broken-image protection:
 * 1. When `hasLocalImage` is false (no local `.webp` file uploaded yet), renders
 *    the warm bakery editorial fallback immediately with 0 network 404 console errors.
 * 2. When a local `.webp` file exists, loads it cleanly and falls back gracefully
 *    via `onError` if the asset is corrupted or unreadable — never showing a broken icon.
 */
export function ProductImage({
  name,
  categoryLabel,
  placeholder,
  src,
  hasLocalImage = false,
  size = "md",
  aspectClassName = "aspect-[4/5]",
  className,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);

  const shouldRenderRealPhoto =
    hasLocalImage && Boolean(src) && failedSrc !== src;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[var(--bg-placeholder)]",
        aspectClassName,
        className
      )}
    >
      {shouldRenderRealPhoto && src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <ProductVisual
          name={name}
          categoryLabel={categoryLabel}
          placeholder={placeholder}
          size={size}
        />
      )}
    </div>
  );
}
