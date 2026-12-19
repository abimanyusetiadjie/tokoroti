"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  PackageCheck,
  TrendingUp,
} from "lucide-react";

import { formatIDR, getStockStatus } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { PeriodMetrics, WarehouseItem } from "@/types";
import { Badge } from "@/components/ui/badge";

export interface KpiCardsProps {
  metrics: PeriodMetrics;
  warehouseStock: WarehouseItem[];
  onOpenStockTab: () => void;
}

export function KpiCards({
  metrics,
  warehouseStock,
  onOpenStockTab,
}: KpiCardsProps) {
  let kritisCount = 0;
  let menipisCount = 0;

  for (const item of warehouseStock) {
    const status = getStockStatus(item.currentStock, item.minThreshold);
    if (status === "KRITIS") {
      kritisCount += 1;
    } else if (status === "MENIPIS") {
      menipisCount += 1;
    }
  }

  const totalAlertCount = kritisCount + menipisCount;
  const directWebChannel = metrics.revenueByChannel.find(
    (entry) => entry.channel === "DIRECT_WEB"
  );
  const directWebOrders = directWebChannel?.orderCount ?? 0;

  const hasCriticalStock = kritisCount > 0;
  const hasAnyAlert = totalAlertCount > 0;

  return (
    <section
      aria-label="Ringkasan KPI operasional"
      className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
    >
      {/* 1. Total Omzet Gabungan */}
      <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
              Total Omzet Gabungan
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Periode: {metrics.label}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4">
          <p className="price-idr tabular-nums text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.65rem]">
            {formatIDR(metrics.totalRevenue)}
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
              {metrics.totalOrders} transaksi
            </span>{" "}
            lintas Kasir, Shopee, Tokped, GoFood &amp; Web
          </p>
        </div>
      </article>

      {/* 2. Total Kue Terjual + Top Mover */}
      <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
              Total Kue Terjual
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Periode: {metrics.label}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
            <PackageCheck className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4">
          <p className="price-idr tabular-nums text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.65rem]">
            {metrics.totalItemsSold}{" "}
            <span className="text-sm font-semibold text-[var(--text-secondary)]">
              kotak/loyang
            </span>
          </p>
          <p className="mt-1.5 truncate text-xs text-[var(--text-secondary)]">
            Top Mover:{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              {metrics.topProductName}
            </span>{" "}
            <span className="price-idr tabular-nums text-[var(--accent-caramel)] font-semibold">
              ({metrics.topProductSold})
            </span>
          </p>
        </div>
      </article>

      {/* 3. Peringatan Stok Gudang */}
      <article
        className={cn(
          "flex flex-col justify-between rounded-2xl border p-5 shadow-2xs",
          hasCriticalStock
            ? "border-[#F5C6C6] bg-[#FFF9F9]"
            : hasAnyAlert
              ? "border-[#F3D4B6] bg-[#FFFBF7]"
              : "border-[var(--border-warm)] bg-[var(--bg-surface)]"
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
              Peringatan Stok Gudang
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Kue jadi &amp; bahan baku real-time
            </p>
          </div>
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
              hasCriticalStock
                ? "bg-[var(--status-kritis-bg)] text-[var(--status-kritis-text)]"
                : hasAnyAlert
                  ? "bg-[var(--status-menipis-bg)] text-[var(--status-menipis-text)]"
                  : "bg-[var(--status-aman-bg)] text-[var(--status-aman-text)]"
            )}
          >
            {hasAnyAlert ? (
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2">
            <p
              className={cn(
                "price-idr tabular-nums text-2xl font-bold tracking-tight sm:text-[1.65rem]",
                hasCriticalStock
                  ? "text-[var(--status-kritis-text)]"
                  : hasAnyAlert
                    ? "text-[var(--status-menipis-text)]"
                    : "text-[var(--status-aman-text)]"
              )}
            >
              {totalAlertCount}{" "}
              <span className="text-sm font-semibold">
                {hasAnyAlert ? "item perlu restok" : "semua aman"}
              </span>
            </p>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {kritisCount > 0 ? (
                <Badge variant="kritis" className="price-idr tabular-nums">
                  {kritisCount} Kritis
                </Badge>
              ) : null}
              {menipisCount > 0 ? (
                <Badge variant="menipis" className="price-idr tabular-nums">
                  {menipisCount} Menipis
                </Badge>
              ) : null}
              {!hasAnyAlert ? <Badge variant="aman">Stok Aman</Badge> : null}
            </div>

            <button
              type="button"
              onClick={onOpenStockTab}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--accent-caramel)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] rounded"
            >
              <span>Cek Stok</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      {/* 4. Estimasi Hemat Biaya Admin */}
      <article className="flex flex-col justify-between rounded-2xl border border-[#CBE7D6] bg-gradient-to-br from-[#FFFFFF] to-[#F4FBF7] p-5 shadow-2xs">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
              Estimasi Hemat Biaya Admin
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Hemat 9% vs potongan marketplace
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--status-aman-bg)] text-[var(--wa-green)]">
            <BadgePercent className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4">
          <p className="price-idr tabular-nums text-2xl font-bold tracking-tight text-[var(--wa-green)] sm:text-[1.65rem]">
            {formatIDR(metrics.directWebAdminSaved)}
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            Dari{" "}
            <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
              {directWebOrders} pesanan Direct Web
            </span>{" "}
            ({metrics.label})
          </p>
        </div>
      </article>
    </section>
  );
}
