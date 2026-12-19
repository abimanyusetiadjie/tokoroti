"use client";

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
    <header className="border-b border-[var(--border-warm)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        {/* Top Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] sm:min-h-9 sm:text-sm"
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

        {/* Title + Period Segmented Control */}
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Dashboard Pantauan Owner — Jenju Bakery
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
              <MapPin
                className="h-4 w-4 shrink-0 text-[var(--accent-caramel)]"
                aria-hidden="true"
              />
              <span>Pemantauan Terpadu Toko &amp; Gudang Taman Poris Gaga</span>
            </p>
          </div>

          {/* Segmented Period Filter */}
          <div
            role="tablist"
            aria-label="Filter periode dashboard"
            className="inline-flex w-full items-center rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-1 sm:w-auto"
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
                    "inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] sm:min-h-9 sm:flex-none sm:text-sm",
                    isActive
                      ? "bg-[var(--accent-caramel)] text-white shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
