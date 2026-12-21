import { formatIDR } from "@/lib/formatters";
import { cn } from "@/lib/utils";

export interface PriceDisplayProps {
  directPrice: number;
  hasPriceRange?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Clean single official price display (no strikethrough discount clutter).
 */
export function PriceDisplay({
  directPrice,
  hasPriceRange = false,
  size = "md",
  className,
}: PriceDisplayProps) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-1.5", className)}>
      {hasPriceRange ? (
        <span className="text-[11px] font-medium text-[var(--text-secondary)]">
          Mulai
        </span>
      ) : null}
      <span
        className={cn(
          "price-idr tabular-nums font-bold text-[var(--text-primary)]",
          size === "sm" && "text-sm",
          size === "md" && "text-sm sm:text-base",
          size === "lg" && "text-lg sm:text-xl"
        )}
      >
        {formatIDR(directPrice)}
      </span>
    </div>
  );
}
