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
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:h-10 sm:flex-nowrap sm:px-6 sm:py-0 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-medium text-emerald-100/90">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 shrink-0 rounded-full bg-bakery-orange"
          />
          <span>
            Draft Preview Konsep — Jenju Bakery (Belum Dipublikasikan)
          </span>
        </p>

        <nav
          aria-label="Navigasi cepat antar tampilan demo"
          className="flex w-full items-center gap-1.5 sm:w-auto sm:shrink-0"
        >
          <Link
            href="/"
            aria-current={!isOwnerMode ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:min-h-7 sm:flex-none",
              !isOwnerMode
                ? "bg-bakery-orange text-white"
                : "bg-white/10 text-emerald-50 hover:bg-white/20"
            )}
          >
            <Store className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Lihat Website</span>
          </Link>

          <Link
            href="/demo-owner"
            aria-current={isOwnerMode ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:min-h-7 sm:flex-none",
              isOwnerMode
                ? "bg-bakery-orange text-white"
                : "bg-white/10 text-emerald-50 hover:bg-white/20"
            )}
          >
            <LayoutDashboard
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>Buka Mode Owner &rarr;</span>
          </Link>
        </nav>
      </div>
    </aside>
  );
}
