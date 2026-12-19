"use client";

import * as React from "react";
import {
  BarChart3,
  Boxes,
  Calculator,
  CheckCircle2,
  RotateCcw,
  X,
} from "lucide-react";

import {
  computePeriodMetrics,
  createInitialOrders,
  createInitialWarehouseStock,
} from "@/data/mock-dashboard";
import { getStockStatus } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { DashboardPeriod } from "@/types";
import { ChannelChart } from "@/components/dashboard/ChannelChart";
import { CsvImportSimulator } from "@/components/dashboard/CsvImportSimulator";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { MiniPosPanel } from "@/components/dashboard/MiniPosPanel";
import { OrderFeedTable } from "@/components/dashboard/OrderFeedTable";
import { WarehouseStockTable } from "@/components/dashboard/WarehouseStockTable";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type DashboardTab = "overview" | "stock" | "pos";

const SSR_INITIAL_ORDERS = createInitialOrders();
const SSR_INITIAL_STOCK = createInitialWarehouseStock();

export interface OwnerDashboardClientProps {
  availableImageMap: Record<string, boolean>;
}

export function OwnerDashboardClient({
  availableImageMap,
}: OwnerDashboardClientProps) {
  const isStoreReady = useStoreReady();
  const orders = useJenjuStore((state) => state.orders);
  const warehouseStock = useJenjuStore((state) => state.warehouseStock);
  const resetDemoData = useJenjuStore((state) => state.resetDemoData);

  const [activePeriod, setActivePeriod] =
    React.useState<DashboardPeriod>("today");
  const [activeTab, setActiveTab] = React.useState<DashboardTab>("overview");
  const [resetDialogOpen, setResetDialogOpen] = React.useState<boolean>(false);
  const [showResetToast, setShowResetToast] = React.useState<boolean>(false);

  const resetToastTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (resetToastTimerRef.current !== null) {
        window.clearTimeout(resetToastTimerRef.current);
      }
    };
  }, []);

  const effectiveOrders = isStoreReady ? orders : SSR_INITIAL_ORDERS;
  const effectiveStock = isStoreReady ? warehouseStock : SSR_INITIAL_STOCK;

  const metrics = React.useMemo(
    () => computePeriodMetrics(activePeriod, effectiveOrders),
    [activePeriod, effectiveOrders]
  );

  const stockAlertCount = React.useMemo(() => {
    return effectiveStock.filter((item) => {
      const status = getStockStatus(item.currentStock, item.minThreshold);
      return status === "KRITIS" || status === "MENIPIS";
    }).length;
  }, [effectiveStock]);

  const handleConfirmReset = () => {
    resetDemoData();
    setActivePeriod("today");
    setResetDialogOpen(false);
    setShowResetToast(true);

    if (resetToastTimerRef.current !== null) {
      window.clearTimeout(resetToastTimerRef.current);
    }
    resetToastTimerRef.current = window.setTimeout(() => {
      setShowResetToast(false);
    }, 5000);
  };

  return (
    <div className="flex min-h-[calc(100dvh-2.5rem)] flex-col bg-[var(--bg-cream)]">
      <DashboardHeader
        activePeriod={activePeriod}
        onPeriodChange={setActivePeriod}
        onRequestReset={() => setResetDialogOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl min-w-0 flex-1 space-y-6 overflow-x-clip px-4 pt-6 sm:px-6 lg:px-8">
        {/* 4 Core KPI Cards (Always Visible Across Tabs) */}
        <KpiCards
          metrics={metrics}
          warehouseStock={effectiveStock}
          onOpenStockTab={() => setActiveTab("stock")}
        />

        {/* Primary Dashboard Navigation Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as DashboardTab)}
          className="min-w-0 gap-5"
        >
          <TabsList aria-label="Menu utama dashboard owner">
            <TabsTrigger value="overview">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              <span>Ringkasan &amp; Penjualan</span>
            </TabsTrigger>

            <TabsTrigger value="stock">
              <Boxes className="h-4 w-4" aria-hidden="true" />
              <span>Stok Gudang</span>
              {stockAlertCount > 0 ? (
                <span className="price-idr tabular-nums ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--status-kritis-bg)] px-1.5 text-[10px] font-bold text-[var(--status-kritis-text)]">
                  {stockAlertCount}
                </span>
              ) : null}
            </TabsTrigger>

            <TabsTrigger value="pos">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Mini-POS Kasir</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Ringkasan & Penjualan */}
          <TabsContent value="overview" className="min-w-0 space-y-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <ChannelChart
                  data={metrics.revenueByChannel}
                  periodLabel={metrics.label}
                  totalRevenue={metrics.totalRevenue}
                />
              </div>

              <div className="min-w-0 lg:col-span-5">
                <CsvImportSimulator />
              </div>
            </div>

            <OrderFeedTable orders={effectiveOrders} />
          </TabsContent>

          {/* Tab 2: Stok Gudang */}
          <TabsContent value="stock" className="min-w-0">
            <WarehouseStockTable warehouseStock={effectiveStock} />
          </TabsContent>

          {/* Tab 3: Mini-POS Kasir */}
          <TabsContent value="pos" className="min-w-0">
            <MiniPosPanel
              warehouseStock={effectiveStock}
              availableImageMap={availableImageMap}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Dedicated Simulation Footer Bar */}
      <DashboardFooter onRequestReset={() => setResetDialogOpen(true)} />

      {/* Confirmation Dialog for Reset Data Demo */}
      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reset Seluruh Data Simulasi Demo?</DialogTitle>
            <DialogDescription>
              Seluruh pesanan tambahan dari Website, Mini-POS, impor CSV,
              keranjang belanja, serta perubahan stok gudang akan dikembalikan
              ke data awal bersih sebelum presentasi.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-2">
            <Button
              variant="outline"
              size="default"
              onClick={() => setResetDialogOpen(false)}
            >
              Batal
            </Button>
            <Button
              variant="destructive"
              size="default"
              onClick={handleConfirmReset}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Ya, Reset Data Demo</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reset Confirmation Toast */}
      {showResetToast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-3 bottom-4 z-50 mx-auto max-w-md sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-full"
        >
          <div className="relative flex items-start gap-3 rounded-2xl border border-[#1F7A4C]/30 bg-[var(--bg-surface)] p-4 pr-12 shadow-2xl shadow-[#2B1E16]/20">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--status-aman-bg)] text-[var(--wa-green)]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Data Simulasi Direset!
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Omzet, riwayat transaksi, stok gudang, dan keranjang belanja
                telah kembali bersih ke kondisi awal demo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowResetToast(false)}
              aria-label="Tutup notifikasi reset"
              className="absolute top-2 right-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
