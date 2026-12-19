"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
      className="relative z-50 w-full border-b border-white/10 bg-[#14100D] text-[#EAE2D6] sm:sticky sm:top-0"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:h-10 sm:flex-nowrap sm:py-0 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-[#D8CEC0]">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8935E]"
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
              "inline-flex min-h-11 flex-1 items-center justify-center rounded-[2px] px-3 py-1 text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8935E] sm:min-h-7 sm:flex-none",
              !isOwnerMode
                ? "bg-[#B8935E] text-[#14100D] font-semibold"
                : "border border-white/15 text-[#EAE2D6] hover:border-white/35 hover:text-white"
            )}
          >
            Lihat Website
          </Link>

          <Link
            href="/demo-owner"
            aria-current={isOwnerMode ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center rounded-[2px] px-3 py-1 text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8935E] sm:min-h-7 sm:flex-none",
              isOwnerMode
                ? "bg-[#B8935E] text-[#14100D] font-semibold"
                : "border border-white/15 text-[#EAE2D6] hover:border-white/35 hover:text-white"
            )}
          >
            Buka Mode Owner &rarr;
          </Link>
        </nav>
      </div>
    </aside>
  );
}
