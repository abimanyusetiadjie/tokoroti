"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ProductPlaceholderStyle } from "@/types";
import { ProductVisual } from "@/components/shared/ProductVisual";

const DEFAULT_SIZES_BY_SIZE: Record<"sm" | "md" | "lg", string> = {
  sm: "72px",
  md: "(max-width: 640px) 46vw, (max-width: 1024px) 32vw, 280px",
  lg: "(max-width: 640px) 120px, 160px",
};

export interface ProductImageProps {
  name: string;
  categoryLabel: string;
  placeholder: ProductPlaceholderStyle;
  src?: string;
  hasLocalImage?: boolean;
  size?: "sm" | "md" | "lg";
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
}

/**
 * Optimized Next.js Image wrapper for all Jenju Bakery products:
 * - Automatically serves adaptive AVIF/WebP via Next.js Image Optimization with accurate responsive `sizes`.
 * - Dual-layer fallback protection: renders warm editorial `ProductVisual` if asset is missing or fails to load.
 */
export function ProductImage({
  name,
  categoryLabel,
  placeholder,
  src,
  hasLocalImage = false,
  size = "md",
  sizes,
  priority = false,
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
        <Image
          src={src}
          alt={name}
          fill
          priority={priority}
          quality={80}
          sizes={sizes ?? DEFAULT_SIZES_BY_SIZE[size]}
          onError={() => setFailedSrc(src)}
          className="object-cover"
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
