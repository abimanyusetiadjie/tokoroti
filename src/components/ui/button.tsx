import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[3px] font-medium tracking-[0.03em] whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)] disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--text-primary)] text-[#FAF7F2] hover:bg-[#33261E]",
        caramel:
          "bg-[var(--accent-caramel)] text-white hover:bg-[var(--accent-caramel-hover)]",
        whatsapp:
          "bg-[var(--wa-green)] text-white hover:bg-[var(--wa-green-hover)] focus-visible:ring-[var(--wa-green)]",
        ivory:
          "bg-[#F9F6F0] text-[#1E1611] hover:bg-white",
        secondary:
          "bg-[var(--accent-soft)] text-[var(--text-primary)] hover:bg-[#E7DAC9]",
        outline:
          "border border-[var(--border-warm)] bg-transparent text-[var(--text-primary)] hover:border-[var(--text-primary)]/40 hover:bg-[var(--bg-linen)]/60",
        outlineLight:
          "border border-white/30 bg-transparent text-[#F9F6F0] hover:border-[#B8935E] hover:bg-white/10",
        ghost:
          "text-[var(--text-primary)] hover:bg-[var(--bg-linen)]/70",
        destructive:
          "bg-[var(--status-kritis-text)] text-white hover:bg-[#8A1818] focus-visible:ring-[var(--status-kritis-text)]",
        link: "min-h-0 px-0 text-[var(--accent-caramel)] underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2.5 text-sm",
        sm: "min-h-11 px-3.5 py-2 text-xs sm:min-h-9 sm:text-xs",
        lg: "min-h-12 px-7 py-3 text-sm tracking-[0.06em]",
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
