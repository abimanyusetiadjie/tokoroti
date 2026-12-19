import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-full border border-transparent px-2.5 py-1 text-[11px] font-bold leading-tight whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "bg-forest text-white",
        soft: "bg-sage text-leaf border-sage-deep",
        bestseller:
          "bg-white text-bakery-orange border-bakery-orange/20 shadow-sm",
        hampers: "bg-forest text-white shadow-sm",
        orange: "bg-bakery-orange text-white shadow-xs",
        outline: "border-forest/20 bg-white text-forest",
        aman: "bg-sage text-leaf",
        menipis: "bg-orange-50 text-bakery-orange-hover",
        kritis: "bg-red-50 text-red-700",
        directWeb: "bg-sage text-leaf",
        shopee: "bg-orange-50 text-bakery-orange",
        tokopedia: "bg-sage text-leaf",
        gofood: "bg-red-50 text-red-700",
        walkIn: "bg-stone-100 text-forest",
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
