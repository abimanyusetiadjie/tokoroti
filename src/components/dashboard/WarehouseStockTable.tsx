"use client";

import * as React from "react";
import {
  CheckCircle2,
  PackagePlus,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { getStockStatus } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { useJenjuStore } from "@/store/useJenjuStore";
import type { StockStatus, WarehouseItem, WarehouseItemType } from "@/types";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type StockCategoryFilter = "ALL" | "KUE_JADI" | "BAHAN_BAKU";

const STOCK_CATEGORY_FILTERS: readonly {
  id: StockCategoryFilter;
  label: string;
}[] = [
  { id: "ALL", label: "Semua" },
  { id: "KUE_JADI", label: "Kue Jadi" },
  { id: "BAHAN_BAKU", label: "Bahan Baku" },
] as const;

const QUICK_RESTOCK_PRESETS = [5, 10, 20, 30] as const;

function getStatusBadgeVariant(status: StockStatus): BadgeProps["variant"] {
  switch (status) {
    case "AMAN":
      return "aman";
    case "MENIPIS":
      return "menipis";
    case "KRITIS":
      return "kritis";
  }
}

function getStatusLabel(status: StockStatus): string {
  switch (status) {
    case "AMAN":
      return "Aman";
    case "MENIPIS":
      return "Menipis";
    case "KRITIS":
      return "Kritis";
  }
}

function getItemTypeLabel(type: WarehouseItemType): string {
  switch (type) {
    case "KUE_JADI":
      return "Kue Jadi";
    case "BAHAN_BAKU":
      return "Bahan Baku";
    case "KEMASAN":
      return "Kemasan";
  }
}

function getProgressBarColor(status: StockStatus): string {
  switch (status) {
    case "AMAN":
      return "bg-[var(--status-aman-text)]";
    case "MENIPIS":
      return "bg-[var(--status-menipis-text)]";
    case "KRITIS":
      return "bg-[var(--status-kritis-text)]";
  }
}

interface RestockToastInfo {
  itemName: string;
  addedQty: number;
  unit: string;
  newStock: number;
}

interface CustomRestockDialogBodyProps {
  item: WarehouseItem;
  onConfirm: (amount: number) => void;
  onCancel: () => void;
}

function CustomRestockDialogBody({
  item,
  onConfirm,
  onCancel,
}: CustomRestockDialogBodyProps) {
  const [amountInput, setAmountInput] = React.useState<string>(
    String(item.restockStep)
  );
  const [errorMessage, setErrorMessage] = React.useState<string>("");

  const parsedAmount = Number(amountInput);
  const isValidAmount =
    Number.isFinite(parsedAmount) &&
    Number.isInteger(parsedAmount) &&
    parsedAmount > 0 &&
    parsedAmount <= 500;

  const projectedStock = isValidAmount
    ? item.currentStock + parsedAmount
    : item.currentStock;
  const projectedStatus = getStockStatus(projectedStock, item.minThreshold);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidAmount) {
      setErrorMessage("Masukkan jumlah restok berupa angka bulat (1–500).");
      return;
    }
    onConfirm(parsedAmount);
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Tambah Stok Gudang</DialogTitle>
        <DialogDescription>
          Catat penambahan stok baru untuk{" "}
          <span className="font-semibold text-[var(--text-primary)]">
            {item.name}
          </span>
          .
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5 text-xs">
          <span className="text-[var(--text-secondary)]">Stok saat ini</span>
          <span className="price-idr tabular-nums font-bold text-[var(--text-primary)]">
            {item.currentStock} {item.unit} (Min. {item.minThreshold})
          </span>
        </div>

        {/* Preset Amount Buttons */}
        <div>
          <p className="mb-1.5 text-xs font-semibold text-[var(--text-primary)]">
            Pilih Cepat Jumlah Restok
          </p>
          <div className="grid grid-cols-4 gap-2">
            {QUICK_RESTOCK_PRESETS.map((preset) => {
              const isSelected = amountInput === String(preset);
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmountInput(String(preset));
                    setErrorMessage("");
                  }}
                  className={cn(
                    "price-idr tabular-nums inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]",
                    isSelected
                      ? "border-[var(--accent-caramel)] bg-[var(--accent-caramel)] text-white"
                      : "border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
                  )}
                >
                  +{preset}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Numeric Input */}
        <div>
          <label
            htmlFor="custom-restock-qty"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            Jumlah Tambahan ({item.unit})
          </label>
          <input
            id="custom-restock-qty"
            type="number"
            min={1}
            max={500}
            step={1}
            value={amountInput}
            onChange={(event) => {
              setAmountInput(event.target.value);
              if (errorMessage) {
                setErrorMessage("");
              }
            }}
            className="price-idr tabular-nums h-11 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3.5 text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--accent-caramel)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-caramel)]/25"
          />
          {errorMessage ? (
            <p
              role="alert"
              className="mt-1 text-xs font-medium text-[var(--status-kritis-text)]"
            >
              {errorMessage}
            </p>
          ) : null}
        </div>

        {/* Projected Result Preview */}
        <div className="flex items-center justify-between rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/70 px-3.5 py-2.5 text-xs">
          <span className="text-[var(--text-secondary)]">
            Saldo setelah restok
          </span>
          <div className="flex items-center gap-2">
            <span className="price-idr tabular-nums font-bold text-[var(--text-primary)]">
              {projectedStock} {item.unit}
            </span>
            <Badge variant={getStatusBadgeVariant(projectedStatus)}>
              {getStatusLabel(projectedStatus)}
            </Badge>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" size="default" onClick={onCancel}>
            Batal
          </Button>
          <Button type="submit" variant="default" size="default">
            <PackagePlus className="h-4 w-4" aria-hidden="true" />
            <span>Simpan Restok</span>
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}

export interface WarehouseStockTableProps {
  warehouseStock: WarehouseItem[];
}

export function WarehouseStockTable({
  warehouseStock,
}: WarehouseStockTableProps) {
  const restockWarehouseItem = useJenjuStore(
    (state) => state.restockWarehouseItem
  );

  const [categoryFilter, setCategoryFilter] =
    React.useState<StockCategoryFilter>("ALL");
  const [customRestockItem, setCustomRestockItem] =
    React.useState<WarehouseItem | null>(null);
  const [restockToast, setRestockToast] =
    React.useState<RestockToastInfo | null>(null);

  const toastTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const categoryCounts = React.useMemo<Record<StockCategoryFilter, number>>(
    () => ({
      ALL: warehouseStock.length,
      KUE_JADI: warehouseStock.filter((item) => item.type === "KUE_JADI")
        .length,
      BAHAN_BAKU: warehouseStock.filter((item) => item.type === "BAHAN_BAKU")
        .length,
    }),
    [warehouseStock]
  );

  const filteredStock = React.useMemo(() => {
    if (categoryFilter === "ALL") {
      return warehouseStock;
    }
    return warehouseStock.filter((item) => item.type === categoryFilter);
  }, [warehouseStock, categoryFilter]);

  const triggerRestock = (item: WarehouseItem, amount: number) => {
    restockWarehouseItem(item.id, amount);
    setRestockToast({
      itemName: item.name,
      addedQty: amount,
      unit: item.unit,
      newStock: item.currentStock + amount,
    });

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setRestockToast(null);
    }, 5000);
  };

  return (
    <>
      <section
        aria-labelledby="warehouse-stock-heading"
        className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs"
      >
        {/* Header & Category Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="warehouse-stock-heading"
              className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
            >
              Monitor Stok Gudang &amp; Dapur Poris Gaga
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Saldo otomatis berkurang saat ada pesanan dari Website, Mini-POS,
              atau impor CSV. Klik{" "}
              <strong className="text-[var(--text-primary)]">+ Restok</strong>{" "}
              untuk memperbarui stok secara instan.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter kategori stok gudang"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {STOCK_CATEGORY_FILTERS.map((filter) => {
              const isActive = categoryFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategoryFilter(filter.id)}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] sm:min-h-9",
                    isActive
                      ? "bg-[var(--accent-caramel)] text-white shadow-xs"
                      : "border border-[var(--border-warm)] bg-[var(--bg-cream)]/70 text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <span>{filter.label}</span>
                  <span
                    className={cn(
                      "price-idr tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                    )}
                  >
                    {categoryCounts[filter.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Operational Table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-warm)] bg-[var(--bg-cream)]/80 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                <th className="rounded-tl-xl px-3.5 py-3">Item Gudang</th>
                <th className="px-3.5 py-3">Kategori</th>
                <th className="px-3.5 py-3">Sisa Stok</th>
                <th className="px-3.5 py-3">Batas Min.</th>
                <th className="px-3.5 py-3">Status</th>
                <th className="px-3.5 py-3">Update</th>
                <th className="rounded-tr-xl px-3.5 py-3 text-right">
                  Aksi Restok
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-warm)]/80">
              {filteredStock.map((item) => {
                const status = getStockStatus(
                  item.currentStock,
                  item.minThreshold
                );
                const maxScale = Math.max(item.minThreshold * 2.2, 1);
                const progressPct = Math.min(
                  100,
                  Math.round((item.currentStock / maxScale) * 100)
                );

                return (
                  <tr
                    key={item.id}
                    className={cn(
                      "transition-colors hover:bg-[var(--bg-cream)]/55",
                      status === "KRITIS" && "bg-[#FFF7F7]",
                      status === "MENIPIS" && "bg-[#FFFBF5]"
                    )}
                  >
                    <td className="px-3.5 py-3.5">
                      <p className="font-semibold text-[var(--text-primary)]">
                        {item.name}
                      </p>
                      <div className="mt-1.5 h-1.5 w-36 overflow-hidden rounded-full bg-[var(--border-warm)]/70">
                        <div
                          style={{ width: `${progressPct}%` }}
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            getProgressBarColor(status)
                          )}
                        />
                      </div>
                    </td>

                    <td className="px-3.5 py-3.5 whitespace-nowrap">
                      <Badge variant="outline">
                        {getItemTypeLabel(item.type)}
                      </Badge>
                    </td>

                    <td className="px-3.5 py-3.5 whitespace-nowrap">
                      <span className="price-idr tabular-nums text-base font-bold text-[var(--text-primary)]">
                        {item.currentStock}
                      </span>{" "}
                      <span className="text-xs text-[var(--text-secondary)]">
                        {item.unit}
                      </span>
                    </td>

                    <td className="price-idr tabular-nums px-3.5 py-3.5 whitespace-nowrap text-xs font-medium text-[var(--text-secondary)]">
                      {item.minThreshold} {item.unit}
                    </td>

                    <td className="px-3.5 py-3.5 whitespace-nowrap">
                      <Badge variant={getStatusBadgeVariant(status)}>
                        {getStatusLabel(status)}
                      </Badge>
                    </td>

                    <td className="price-idr tabular-nums px-3.5 py-3.5 whitespace-nowrap text-xs text-[var(--text-secondary)]">
                      {item.lastUpdated}
                    </td>

                    <td className="px-3.5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          variant={status === "AMAN" ? "outline" : "default"}
                          size="sm"
                          onClick={() => triggerRestock(item, item.restockStep)}
                          aria-label={`Restok cepat ${item.name} sebesar ${item.restockStep} ${item.unit}`}
                          className="price-idr tabular-nums"
                        >
                          <PackagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>+ Restok (+{item.restockStep})</span>
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setCustomRestockItem(item)}
                          aria-label={`Atur jumlah restok khusus untuk ${item.name}`}
                          className="h-9 w-9"
                        >
                          <SlidersHorizontal
                            className="h-4 w-4 text-[var(--text-secondary)]"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <ul className="mt-4 space-y-2.5 md:hidden">
          {filteredStock.map((item) => {
            const status = getStockStatus(item.currentStock, item.minThreshold);
            const maxScale = Math.max(item.minThreshold * 2.2, 1);
            const progressPct = Math.min(
              100,
              Math.round((item.currentStock / maxScale) * 100)
            );

            return (
              <li
                key={item.id}
                className={cn(
                  "rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/45 p-3.5",
                  status === "KRITIS" && "border-[#F5C6C6] bg-[#FFF8F8]",
                  status === "MENIPIS" && "border-[#F3D4B6] bg-[#FFFBF5]"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline">
                        {getItemTypeLabel(item.type)}
                      </Badge>
                      <Badge variant={getStatusBadgeVariant(status)}>
                        {getStatusLabel(status)}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                      {item.name}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="price-idr tabular-nums text-lg font-bold leading-none text-[var(--text-primary)]">
                      {item.currentStock}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      {item.unit}
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-warm)]/80">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      getProgressBarColor(status)
                    )}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                  <span className="price-idr tabular-nums">
                    Batas min: {item.minThreshold} {item.unit}
                  </span>
                  <span className="price-idr tabular-nums">
                    Update: {item.lastUpdated}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <Button
                    variant={status === "AMAN" ? "outline" : "default"}
                    size="default"
                    onClick={() => triggerRestock(item, item.restockStep)}
                    className="price-idr tabular-nums flex-1"
                  >
                    <PackagePlus className="h-4 w-4" aria-hidden="true" />
                    <span>+ Restok (+{item.restockStep})</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCustomRestockItem(item)}
                    aria-label={`Atur jumlah restok khusus untuk ${item.name}`}
                  >
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Custom Restock Input Dialog */}
      <Dialog
        open={customRestockItem !== null}
        onOpenChange={(open) => {
          if (!open) {
            setCustomRestockItem(null);
          }
        }}
      >
        {customRestockItem ? (
          <CustomRestockDialogBody
            key={customRestockItem.id}
            item={customRestockItem}
            onConfirm={(amount) => {
              triggerRestock(customRestockItem, amount);
              setCustomRestockItem(null);
            }}
            onCancel={() => setCustomRestockItem(null)}
          />
        ) : null}
      </Dialog>

      {/* Restock Feedback Toast */}
      {restockToast ? (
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
                Stok Gudang Diperbarui!
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">
                  {restockToast.itemName}
                </strong>{" "}
                ditambah{" "}
                <span className="price-idr tabular-nums font-bold text-[var(--wa-green)]">
                  +{restockToast.addedQty} {restockToast.unit}
                </span>{" "}
                (saldo kini{" "}
                <span className="price-idr tabular-nums font-semibold text-[var(--text-primary)]">
                  {restockToast.newStock} {restockToast.unit}
                </span>
                ).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRestockToast(null)}
              aria-label="Tutup notifikasi restok"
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
