import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-full border border-transparent px-2.5 py-0.5 text-[11px] font-semibold leading-tight whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "bg-amber-800 text-white",
        soft: "bg-amber-50 text-amber-900 border-amber-200/80",
        bestseller: "bg-amber-800 text-white shadow-xs",
        hampers: "border-amber-200 bg-amber-50 text-amber-900",
        outline: "border-stone-200 bg-white text-stone-700",
        aman: "bg-emerald-50 text-emerald-700",
        menipis: "bg-amber-50 text-amber-800",
        kritis: "bg-red-50 text-red-700",
        directWeb: "bg-emerald-50 text-emerald-700",
        shopee: "bg-orange-50 text-orange-700",
        tokopedia: "bg-emerald-50 text-emerald-700",
        gofood: "bg-red-50 text-red-700",
        walkIn: "bg-stone-100 text-stone-700",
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
