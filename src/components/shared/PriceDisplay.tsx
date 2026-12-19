import { formatIDR } from "@/lib/formatters";
import { cn } from "@/lib/utils";

export interface PriceDisplayProps {
  directPrice: number;
  marketplacePrice?: number;
  hasPriceRange?: boolean;
  showSavingsBadge?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PriceDisplay({
  directPrice,
  marketplacePrice,
  hasPriceRange = false,
  showSavingsBadge = true,
  size = "md",
  className,
}: PriceDisplayProps) {
  const savings =
    marketplacePrice !== undefined && marketplacePrice > directPrice
      ? marketplacePrice - directPrice
      : 0;

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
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
        {savings > 0 && marketplacePrice !== undefined ? (
          <span className="price-idr tabular-nums text-[11px] text-[var(--text-muted)] line-through sm:text-xs">
            {formatIDR(marketplacePrice)}
          </span>
        ) : null}
      </div>

      {showSavingsBadge && savings > 0 ? (
        <p className="price-idr tabular-nums text-[11px] font-semibold leading-snug text-[var(--wa-green)]">
          Hemat {formatIDR(savings)} vs marketplace
        </p>
      ) : null}
    </div>
  );
}
