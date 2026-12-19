"use client";

import * as React from "react";
import {
  CheckCircle2,
  FileSpreadsheet,
  Loader2,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

import { formatIDR } from "@/lib/formatters";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ImportResultSummary {
  batchNumber: number;
  orderCount: number;
  totalQty: number;
  totalAmount: number;
  shopeeCount: number;
  tokopediaCount: number;
}

export function CsvImportSimulator() {
  const isStoreReady = useStoreReady();
  const csvImportCount = useJenjuStore((state) => state.csvImportCount);
  const simulateMarketplaceCsvImport = useJenjuStore(
    (state) => state.simulateMarketplaceCsvImport
  );

  const [isImporting, setIsImporting] = React.useState(false);
  const [lastResult, setLastResult] =
    React.useState<ImportResultSummary | null>(null);
  const [showToast, setShowToast] = React.useState(false);

  const importTimerRef = React.useRef<number | null>(null);
  const toastTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (importTimerRef.current !== null) {
        window.clearTimeout(importTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSimulateImport = () => {
    if (isImporting) {
      return;
    }

    setIsImporting(true);
    setShowToast(false);

    importTimerRef.current = window.setTimeout(() => {
      const importedOrders = simulateMarketplaceCsvImport();
      const totalAmount = importedOrders.reduce(
        (sum, order) => sum + order.totalAmount,
        0
      );
      const totalQty = importedOrders.reduce(
        (sum, order) => sum + order.totalQty,
        0
      );
      const shopeeCount = importedOrders.filter(
        (order) => order.channel === "SHOPEE"
      ).length;
      const tokopediaCount = importedOrders.filter(
        (order) => order.channel === "TOKOPEDIA"
      ).length;

      const nextBatch = (isStoreReady ? csvImportCount : 0) + 1;

      setLastResult({
        batchNumber: nextBatch,
        orderCount: importedOrders.length,
        totalQty,
        totalAmount,
        shopeeCount,
        tokopediaCount,
      });
      setIsImporting(false);
      setShowToast(true);

      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setShowToast(false);
      }, 6500);
    }, 1000);
  };

  const visibleImportCount = isStoreReady ? csvImportCount : 0;

  return (
    <>
      <section
        aria-labelledby="csv-simulator-heading"
        className="flex flex-col justify-between rounded-2xl border border-[#E3CCB7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF7F2] to-[#F5E9DF]/70 p-5 shadow-2xs"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="soft" className="gap-1.5 px-2.5 py-1">
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Rekap Marketplace Praktis</span>
            </Badge>
            {visibleImportCount > 0 ? (
              <Badge variant="aman" className="price-idr tabular-nums">
                {visibleImportCount}x impor hari ini
              </Badge>
            ) : null}
          </div>

          <h2
            id="csv-simulator-heading"
            className="mt-3 font-display text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl"
          >
            Import Laporan Shopee &amp; Tokopedia (.CSV)
          </h2>

          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Tanpa perlu integrasi API rumit. Admin toko cukup unggah file ekspor
            harian dari Seller Center — omzet gabungan, grafik kanal, dan stok
            gudang langsung tersinkronisasi otomatis.
          </p>

          <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
            <li className="flex items-center gap-2">
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-caramel)]"
                aria-hidden="true"
              />
              <span>
                Menambahkan{" "}
                <strong className="text-[var(--text-primary)]">
                  3 transaksi baru
                </strong>{" "}
                (2 Shopee + 1 Tokopedia)
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-caramel)]"
                aria-hidden="true"
              />
              <span>
                Otomatis memotong stok Bika Ambon, Bolu Marmer, Brownies &amp;
                Hampers
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-5 space-y-3">
          <Button
            variant="default"
            size="lg"
            onClick={handleSimulateImport}
            disabled={isImporting}
            className="h-auto w-full px-4 py-3 text-center text-sm leading-snug whitespace-normal shadow-xs"
          >
            {isImporting ? (
              <>
                <Loader2
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                <span>Membaca file laporan_shopee_harian.csv...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Simulasi Import Laporan Shopee/Tokped (.CSV)</span>
              </>
            )}
          </Button>

          {lastResult ? (
            <div className="rounded-xl border border-[#CBE7D6] bg-[var(--status-aman-bg)]/80 px-3.5 py-2.5 text-xs text-[var(--status-aman-text)]">
              <p className="font-bold">
                Batch #{lastResult.batchNumber} berhasil diimpor (
                {lastResult.orderCount} pesanan · {lastResult.totalQty} kue)
              </p>
              <p className="price-idr tabular-nums mt-0.5 text-[11px]">
                Omzet bertambah +{formatIDR(lastResult.totalAmount)} (
                {lastResult.shopeeCount} Shopee, {lastResult.tokopediaCount}{" "}
                Tokopedia) &amp; stok gudang diperbarui.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Floating Import Confirmation Toast */}
      {showToast && lastResult ? (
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
                Import laporan_shopee_harian.csv selesai!
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                  +{lastResult.orderCount} pesanan
                </span>{" "}
                ({lastResult.shopeeCount} Shopee &amp;{" "}
                {lastResult.tokopediaCount} Tokopedia) senilai{" "}
                <span className="price-idr tabular-nums font-bold text-[var(--wa-green)]">
                  +{formatIDR(lastResult.totalAmount)}
                </span>{" "}
                telah masuk &amp; memotong{" "}
                <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                  {lastResult.totalQty} kue
                </span>{" "}
                dari stok gudang.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowToast(false)}
              aria-label="Tutup notifikasi impor CSV"
              className="absolute top-2 right-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
