import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-full border border-transparent px-2.5 py-0.5 text-[11px] font-semibold leading-tight whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent-caramel)] text-white",
        soft: "bg-[var(--accent-soft)] text-[var(--accent-caramel)]",
        bestseller: "bg-[var(--accent-caramel)] text-white shadow-xs",
        hampers:
          "border-[#E3CBB8] bg-[var(--accent-soft)] text-[var(--text-primary)]",
        outline:
          "border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-secondary)]",
        aman: "bg-[var(--status-aman-bg)] text-[var(--status-aman-text)]",
        menipis:
          "bg-[var(--status-menipis-bg)] text-[var(--status-menipis-text)]",
        kritis: "bg-[var(--status-kritis-bg)] text-[var(--status-kritis-text)]",
        directWeb:
          "bg-[var(--status-direct-web-bg)] text-[var(--status-direct-web-text)]",
        shopee:
          "bg-[var(--status-shopee-bg)] text-[var(--status-shopee-text)]",
        tokopedia:
          "bg-[var(--status-tokopedia-bg)] text-[var(--status-tokopedia-text)]",
        gofood:
          "bg-[var(--status-gofood-bg)] text-[var(--status-gofood-text)]",
        walkIn:
          "bg-[var(--status-walk-in-bg)] text-[var(--status-walk-in-text)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
