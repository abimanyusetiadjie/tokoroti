import type { Metadata } from "next";

import { getAvailableProductImageMap } from "@/lib/product-images.server";
import { OwnerDashboardClient } from "@/components/dashboard/OwnerDashboardClient";

export const metadata: Metadata = {
  title: "Dashboard Pantauan Owner",
  description:
    "Simulasi dashboard pantauan omzet multi-channel, stok gudang, dan Mini-POS untuk owner Jenju Bakery Taman Poris Gaga.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DemoOwnerPage() {
  const availableImageMap = getAvailableProductImageMap();
  return <OwnerDashboardClient availableImageMap={availableImageMap} />;
}
