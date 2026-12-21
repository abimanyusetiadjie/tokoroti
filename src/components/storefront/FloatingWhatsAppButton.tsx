"use client";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, getActiveWhatsAppTarget } from "@/lib/whatsapp";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

/**
 * Standard floating WhatsApp action button anchored at the bottom-right corner.
 * - Uses official WhatsApp brand green (#25D366) and authentic WhatsApp emblem.
 * - Routes to the active WhatsApp target (demo pitch number 0813-9858-9745 when DEMO_MODE=true).
 * - Automatically lifts above FloatingCartBar on mobile when cart has items so controls never collide.
 */
export function FloatingWhatsAppButton() {
  const isStoreReady = useStoreReady();
  const cartLength = useJenjuStore((state) => state.cart.length);
  const isCartOpen = useJenjuStore((state) => state.isCartOpen);

  if (isCartOpen) {
    return null;
  }

  const hasCartItems = isStoreReady && cartLength > 0;
  const waTarget = getActiveWhatsAppTarget();
  const waUrl = buildWhatsAppUrl(
    `Halo ${BAKERY_INFO.brandName}! Saya ingin bertanya mengenai menu kue dan pemesanan hari ini.`
  );

  return (
    <div
      className={cn(
        "fixed right-4 z-40 transition-all duration-200 sm:right-6 sm:bottom-6",
        hasCartItems ? "bottom-[84px]" : "bottom-4"
      )}
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat WhatsApp Jenju Bakery ${waTarget.display}`}
        title={`Chat WhatsApp ${waTarget.display}`}
        className="group relative inline-flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.42)] ring-2 ring-white/90 transition-transform duration-200 hover:scale-105 hover:bg-[#1EBE5D] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:h-[58px] sm:w-[58px]"
      >
        <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />

        {/* Subtle desktop hover tooltip */}
        <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden items-center rounded-full bg-forest px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex">
          Chat WA · {waTarget.display}
        </span>
      </a>
    </div>
  );
}
