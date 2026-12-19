"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Store } from "lucide-react";

import { cn } from "@/lib/utils";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export function DemoModeBanner() {
  const pathname = usePathname();

  if (!IS_DEMO_MODE) {
    return null;
  }

  const isOwnerMode = pathname.startsWith("/demo-owner");

  return (
    <aside
      aria-label="Mode Preview Draft Jenju Bakery"
      className="relative z-50 w-full border-b border-white/10 bg-[#0B2418] text-emerald-50 sm:sticky sm:top-0"
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-2 px-3 sm:h-8 sm:px-6 lg:px-8">
        <p className="flex min-w-0 items-center gap-1.5 truncate text-[11px] font-medium text-emerald-100/90">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-bakery-orange"
          />
          <span className="truncate sm:hidden">Draft Preview — Jenju Bakery</span>
          <span className="hidden truncate sm:inline">
            Draft Preview — Jenju Bakery (Belum Dipublikasikan)
          </span>
        </p>

        <nav
          aria-label="Navigasi cepat antar tampilan demo"
          className="flex shrink-0 items-center gap-1.5"
        >
          <Link
            href="/"
            aria-current={!isOwnerMode ? "page" : undefined}
            className={cn(
              "inline-flex h-6 items-center justify-center gap-1 rounded px-2 text-[10px] font-bold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:px-2.5 sm:text-[11px]",
              !isOwnerMode
                ? "bg-bakery-orange text-white"
                : "bg-white/10 text-emerald-50 hover:bg-white/20"
            )}
          >
            <Store className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Lihat Website</span>
            <span className="sm:hidden">Web</span>
          </Link>

          <Link
            href="/demo-owner"
            aria-current={isOwnerMode ? "page" : undefined}
            className={cn(
              "inline-flex h-6 items-center justify-center gap-1 rounded px-2 text-[10px] font-bold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:px-2.5 sm:text-[11px]",
              isOwnerMode
                ? "bg-bakery-orange text-white"
                : "bg-white/10 text-emerald-50 hover:bg-white/20"
            )}
          >
            <LayoutDashboard
              className="h-3 w-3 shrink-0"
              aria-hidden="true"
            />
            <span>Mode Owner &rarr;</span>
          </Link>
        </nav>
      </div>
    </aside>
  );
}
