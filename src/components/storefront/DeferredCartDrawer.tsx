"use client";

import dynamic from "next/dynamic";

import { useJenjuStore } from "@/store/useJenjuStore";

const DynamicCartDrawer = dynamic(
  () =>
    import("@/components/storefront/CartDrawer").then(
      (mod) => mod.CartDrawer
    ),
  { ssr: false }
);

export interface DeferredCartDrawerProps {
  availableImageMap: Record<string, boolean>;
}

/**
 * Defers downloading & hydrating the CartDrawer checkout bundle until the user
 * opens the cart, keeping `/` first-load JavaScript minimal and fast.
 */
export function DeferredCartDrawer({
  availableImageMap,
}: DeferredCartDrawerProps) {
  const hasOpenedCart = useJenjuStore((state) => state.hasOpenedCart);

  if (!hasOpenedCart) {
    return null;
  }

  return <DynamicCartDrawer availableImageMap={availableImageMap} />;
}
