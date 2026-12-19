import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-forest text-white shadow-xs hover:bg-forest-hover",
        orange:
          "bg-bakery-orange text-white shadow-xs hover:bg-bakery-orange-hover",
        whatsapp:
          "bg-leaf text-white shadow-xs hover:bg-forest focus-visible:ring-leaf",
        secondary: "bg-cream text-forest hover:bg-cream-deep",
        outline:
          "border-2 border-forest bg-white text-forest hover:bg-forest hover:text-white",
        ghost: "text-forest hover:bg-sage/70",
        destructive:
          "bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-700",
        link: "min-h-0 px-0 text-bakery-orange underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2.5 text-sm",
        sm: "min-h-11 px-3.5 py-2 text-xs sm:min-h-9 sm:text-sm",
        lg: "min-h-12 px-7 py-3 text-sm sm:text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
