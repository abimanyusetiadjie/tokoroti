"use client";

import * as React from "react";
import { ReceiptText } from "lucide-react";

import {
  formatIDR,
  getOrderChannelLabel,
  getPaymentMethodLabel,
} from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { OrderChannel, OrderRecord, OrderStatus } from "@/types";
import { Badge, type BadgeProps } from "@/components/ui/badge";

type ChannelFilter = "ALL" | OrderChannel;

const CHANNEL_FILTERS: readonly { id: ChannelFilter; label: string }[] = [
  { id: "ALL", label: "Semua Kanal" },
  { id: "DIRECT_WEB", label: "Direct Web" },
  { id: "WALK_IN", label: "Kasir Toko" },
  { id: "SHOPEE", label: "Shopee" },
  { id: "TOKOPEDIA", label: "Tokopedia" },
  { id: "GOFOOD", label: "GoFood" },
] as const;

function getChannelBadgeVariant(channel: OrderChannel): BadgeProps["variant"] {
  switch (channel) {
    case "DIRECT_WEB":
      return "directWeb";
    case "WALK_IN":
      return "walkIn";
    case "SHOPEE":
      return "shopee";
    case "TOKOPEDIA":
      return "tokopedia";
    case "GOFOOD":
      return "gofood";
  }
}

function getStatusBadgeVariant(status: OrderStatus): BadgeProps["variant"] {
  switch (status) {
    case "BARU":
      return "bestseller";
    case "DIPROSES":
      return "menipis";
    case "SELESAI":
      return "aman";
  }
}

function getStatusLabel(status: OrderStatus): string {
  switch (status) {
    case "BARU":
      return "Pesanan Baru";
    case "DIPROSES":
      return "Diproses";
    case "SELESAI":
      return "Selesai";
  }
}

export interface OrderFeedTableProps {
  orders: OrderRecord[];
}

export function OrderFeedTable({ orders }: OrderFeedTableProps) {
  const [channelFilter, setChannelFilter] =
    React.useState<ChannelFilter>("ALL");

  const channelCounts = React.useMemo<Record<ChannelFilter, number>>(
    () => ({
      ALL: orders.length,
      DIRECT_WEB: orders.filter((o) => o.channel === "DIRECT_WEB").length,
      WALK_IN: orders.filter((o) => o.channel === "WALK_IN").length,
      SHOPEE: orders.filter((o) => o.channel === "SHOPEE").length,
      TOKOPEDIA: orders.filter((o) => o.channel === "TOKOPEDIA").length,
      GOFOOD: orders.filter((o) => o.channel === "GOFOOD").length,
    }),
    [orders]
  );

  const filteredOrders = React.useMemo(() => {
    if (channelFilter === "ALL") {
      return orders;
    }
    return orders.filter((order) => order.channel === channelFilter);
  }, [orders, channelFilter]);

  return (
    <section
      aria-labelledby="order-feed-heading"
      className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs"
    >
      {/* Header & Channel Filter Pills */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="order-feed-heading"
            className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
          >
            Aktivitas Transaksi Lintas Kanal
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Pesanan terbaru dari website publik (/), impor CSV marketplace, dan
            kasir toko muncul paling atas.
          </p>
        </div>

        <p className="price-idr tabular-nums shrink-0 text-xs font-semibold text-[var(--text-secondary)]">
          Menampilkan{" "}
          <span className="font-bold text-[var(--text-primary)]">
            {filteredOrders.length}
          </span>{" "}
          transaksi
        </p>
      </div>

      {/* Horizontal Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter transaksi menurut kanal"
        className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {CHANNEL_FILTERS.map((filter) => {
          const isActive = channelFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setChannelFilter(filter.id)}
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
                {channelCounts[filter.id]}
              </span>
            </button>
          );
        })}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-warm)] bg-[var(--bg-cream)]/50 px-6 py-10 text-center">
          <ReceiptText
            className="h-8 w-8 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <p className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
            Belum ada transaksi pada kanal ini
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Coba buat pesanan dari Website Publik atau klik tombol Simulasi
            Import CSV.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-warm)] bg-[var(--bg-cream)]/80 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  <th className="rounded-tl-xl px-3.5 py-3">Waktu &amp; ID</th>
                  <th className="px-3.5 py-3">Pelanggan</th>
                  <th className="px-3.5 py-3">Kanal</th>
                  <th className="px-3.5 py-3">Ringkasan Pesanan</th>
                  <th className="px-3.5 py-3">Status</th>
                  <th className="rounded-tr-xl px-3.5 py-3 text-right">
                    Total Omzet
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-warm)]/80">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className={cn(
                      "transition-colors hover:bg-[var(--bg-cream)]/55",
                      order.status === "BARU" && "bg-[var(--status-aman-bg)]/35"
                    )}
                  >
                    <td className="px-3.5 py-3.5 align-top whitespace-nowrap">
                      <p className="price-idr tabular-nums text-xs font-bold text-[var(--text-primary)]">
                        {order.timeLabel}
                      </p>
                      <p className="price-idr tabular-nums mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {order.id}
                      </p>
                    </td>

                    <td className="px-3.5 py-3.5 align-top">
                      <p className="font-semibold text-[var(--text-primary)]">
                        {order.customerName}
                      </p>
                      {order.paymentMethod ? (
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                          Bayar: {getPaymentMethodLabel(order.paymentMethod)}
                        </p>
                      ) : null}
                    </td>

                    <td className="px-3.5 py-3.5 align-top whitespace-nowrap">
                      <Badge variant={getChannelBadgeVariant(order.channel)}>
                        {getOrderChannelLabel(order.channel)}
                      </Badge>
                    </td>

                    <td className="max-w-xs px-3.5 py-3.5 align-top">
                      <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                        {order.itemsSummary}
                      </p>
                      <p className="price-idr tabular-nums mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        {order.totalQty} kotak/pcs
                      </p>
                    </td>

                    <td className="px-3.5 py-3.5 align-top whitespace-nowrap">
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {getStatusLabel(order.status)}
                      </Badge>
                    </td>

                    <td className="px-3.5 py-3.5 text-right align-top whitespace-nowrap">
                      <p className="price-idr tabular-nums font-bold text-[var(--text-primary)]">
                        {formatIDR(order.totalAmount)}
                      </p>
                      {order.estimatedAdminSaved > 0 ? (
                        <p className="price-idr tabular-nums mt-0.5 text-[11px] font-semibold text-[var(--wa-green)]">
                          Hemat admin {formatIDR(order.estimatedAdminSaved)}
                        </p>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards View */}
          <ul className="mt-4 space-y-2.5 md:hidden">
            {filteredOrders.map((order) => (
              <li
                key={order.id}
                className={cn(
                  "rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/45 p-3.5",
                  order.status === "BARU" &&
                    "border-[#CBE7D6] bg-[var(--status-aman-bg)]/40"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant={getChannelBadgeVariant(order.channel)}>
                      {getOrderChannelLabel(order.channel)}
                    </Badge>
                    <Badge variant={getStatusBadgeVariant(order.status)}>
                      {getStatusLabel(order.status)}
                    </Badge>
                  </div>
                  <span className="price-idr tabular-nums text-[11px] font-semibold text-[var(--text-secondary)]">
                    {order.timeLabel}
                  </span>
                </div>

                <div className="mt-2.5 flex items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {order.customerName}
                  </p>
                  <span className="price-idr tabular-nums text-[11px] text-[var(--text-muted)]">
                    {order.id}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {order.itemsSummary}
                </p>

                <div className="mt-2.5 flex items-end justify-between gap-2 border-t border-[var(--border-warm)]/80 pt-2">
                  <span className="price-idr tabular-nums text-[11px] text-[var(--text-secondary)]">
                    {order.totalQty} item
                    {order.paymentMethod
                      ? ` · ${getPaymentMethodLabel(order.paymentMethod)}`
                      : ""}
                  </span>
                  <div className="text-right">
                    <p className="price-idr tabular-nums text-sm font-bold text-[var(--text-primary)]">
                      {formatIDR(order.totalAmount)}
                    </p>
                    {order.estimatedAdminSaved > 0 ? (
                      <p className="price-idr tabular-nums text-[11px] font-semibold text-[var(--wa-green)]">
                        Hemat admin {formatIDR(order.estimatedAdminSaved)}
                      </p>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
