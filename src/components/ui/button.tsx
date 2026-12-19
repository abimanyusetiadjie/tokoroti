import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent-caramel)] text-white shadow-xs hover:bg-[var(--accent-caramel-hover)]",
        whatsapp:
          "bg-[var(--wa-green)] text-white shadow-xs hover:bg-[var(--wa-green-hover)] focus-visible:ring-[var(--wa-green)]",
        secondary:
          "bg-[var(--accent-soft)] text-[var(--text-primary)] hover:bg-[#EDD8C7]",
        outline:
          "border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)]",
        ghost:
          "text-[var(--text-primary)] hover:bg-[var(--accent-soft)]",
        destructive:
          "bg-[var(--status-kritis-text)] text-white hover:bg-[#991B1B] focus-visible:ring-[var(--status-kritis-text)]",
        link: "min-h-0 px-0 text-[var(--accent-caramel)] underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-4 py-2.5 text-sm",
        sm: "min-h-11 px-3.5 py-2 text-xs sm:min-h-9 sm:text-sm",
        lg: "min-h-12 px-6 py-3 text-base",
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
