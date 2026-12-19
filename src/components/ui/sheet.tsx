"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

function Sheet({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-[#2B1E16]/50 backdrop-blur-[2px] data-[state=open]:animate-[jenju-fade-in_160ms_ease-out] data-[state=closed]:animate-[jenju-fade-out_140ms_ease-in]",
        className
      )}
      {...props}
    />
  );
}

const sheetVariants = cva(
  "fixed z-50 flex flex-col bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl focus:outline-none",
  {
    variants: {
      side: {
        right:
          "inset-y-0 right-0 h-full w-full border-l border-[var(--border-warm)] sm:max-w-md data-[state=open]:animate-[jenju-slide-in-right_220ms_ease-out] data-[state=closed]:animate-[jenju-slide-out-right_180ms_ease-in]",
        left: "inset-y-0 left-0 h-full w-full border-r border-[var(--border-warm)] sm:max-w-md data-[state=open]:animate-[jenju-slide-in-left_220ms_ease-out] data-[state=closed]:animate-[jenju-slide-out-left_180ms_ease-in]",
        bottom:
          "inset-x-0 bottom-0 max-h-[90dvh] w-full rounded-t-2xl border-t border-[var(--border-warm)] data-[state=open]:animate-[jenju-slide-in-bottom_220ms_ease-out] data-[state=closed]:animate-[jenju-slide-out-bottom_180ms_ease-in]",
        top: "inset-x-0 top-0 max-h-[85dvh] w-full rounded-b-2xl border-b border-[var(--border-warm)] data-[state=open]:animate-[jenju-slide-in-top_220ms_ease-out] data-[state=closed]:animate-[jenju-slide-out-top_180ms_ease-in]",
        responsive:
          "inset-x-0 bottom-0 max-h-[92dvh] w-full rounded-t-2xl border-t border-[var(--border-warm)] data-[state=open]:animate-[jenju-slide-in-bottom_220ms_ease-out] data-[state=closed]:animate-[jenju-slide-out-bottom_180ms_ease-in] sm:inset-x-auto sm:inset-y-0 sm:right-0 sm:h-full sm:max-h-none sm:max-w-md sm:rounded-none sm:border-t-0 sm:border-l sm:data-[state=open]:animate-[jenju-slide-in-right_220ms_ease-out] sm:data-[state=closed]:animate-[jenju-slide-out-right_180ms_ease-in]",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
);

interface SheetContentProps
  extends React.ComponentProps<typeof DialogPrimitive.Content>,
    VariantProps<typeof sheetVariants> {
  showCloseButton?: boolean;
}

function SheetContent({
  side = "right",
  className,
  children,
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  const showHandle = side === "bottom" || side === "responsive";

  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content
        data-slot="sheet-content"
        className={cn(sheetVariants({ side }), className)}
        {...props}
      >
        {showHandle ? (
          <div
            aria-hidden="true"
            className={cn(
              "mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-[var(--border-warm)]",
              side === "responsive" && "sm:hidden"
            )}
          />
        ) : null}
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close
            aria-label="Tutup panel"
            className="absolute top-3 right-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "flex flex-col gap-1 border-b border-[var(--border-warm)] px-5 py-4 pr-14",
        className
      )}
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "mt-auto flex flex-col gap-2 border-t border-[var(--border-warm)] bg-[var(--bg-cream)]/60 px-5 py-4",
        className
      )}
      {...props}
    />
  );
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-display text-lg font-bold leading-snug text-[var(--text-primary)]",
        className
      )}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-[var(--text-secondary)]", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
};
