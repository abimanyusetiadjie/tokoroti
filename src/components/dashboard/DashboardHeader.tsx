"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, RotateCcw } from "lucide-react";

import { PERIOD_LABELS } from "@/data/mock-dashboard";
import { cn } from "@/lib/utils";
import type { DashboardPeriod } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PERIOD_OPTIONS: readonly DashboardPeriod[] = [
  "today",
  "7d",
  "30d",
] as const;

export interface DashboardHeaderProps {
  activePeriod: DashboardPeriod;
  onPeriodChange: (period: DashboardPeriod) => void;
  onRequestReset: () => void;
}

export function DashboardHeader({
  activePeriod,
  onPeriodChange,
  onRequestReset,
}: DashboardHeaderProps) {
  return (
    <header className="border-b border-forest/12 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        {/* Top Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-forest/15 bg-cream/70 px-3.5 py-2 text-xs font-bold text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:min-h-9 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Website Toko</span>
          </Link>

          <div className="flex items-center gap-2">
            <Badge variant="directWeb" className="hidden px-2.5 py-1 sm:inline-flex">
              Sinkron Lokal Real-Time
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={onRequestReset}
              aria-label="Reset data simulasi demo ke kondisi awal"
              className="gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Data Demo</span>
            </Button>
          </div>
        </div>

        {/* Title with Real Jenju Bakery Logo + Period Segmented Control */}
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-forest/10 bg-cream/60 p-1.5 sm:h-[72px] sm:w-[72px]">
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={144}
                height={122}
                sizes="72px"
                quality={85}
                className="h-full w-auto object-contain"
              />
            </div>

            <div>
              <h1 className="font-display text-2xl font-black tracking-tight text-forest sm:text-3xl">
                Dashboard Pantauan Owner — Jenju Bakery
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-bakery-orange"
                  aria-hidden="true"
                />
                <span>Pemantauan Terpadu Toko &amp; Gudang Taman Poris Gaga</span>
              </p>
            </div>
          </div>

          {/* Segmented Period Filter */}
          <div
            role="tablist"
            aria-label="Filter periode dashboard"
            className="inline-flex w-full items-center rounded-xl border border-forest/15 bg-cream/60 p-1 sm:w-auto"
          >
            {PERIOD_OPTIONS.map((period) => {
              const isActive = activePeriod === period;
              return (
                <button
                  key={period}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onPeriodChange(period)}
                  className={cn(
                    "inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:min-h-9 sm:flex-none sm:text-sm",
                    isActive
                      ? "bg-forest text-white shadow-xs"
                      : "text-forest/70 hover:text-forest"
                  )}
                >
                  {PERIOD_LABELS[period]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
