"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatIDR } from "@/lib/formatters";
import { useStoreReady } from "@/store/useJenjuStore";
import type { ChannelRevenueDatum, OrderChannel } from "@/types";

const CHANNEL_BAR_COLORS: Record<OrderChannel, string> = {
  WALK_IN: "#4A372B",
  SHOPEE: "#C2571A",
  TOKOPEDIA: "#047857",
  GOFOOD: "#DC2626",
  DIRECT_WEB: "#1F7A4C",
};

interface ChannelChartRow extends ChannelRevenueDatum {
  sharePercent: number;
  fill: string;
}

interface CustomTooltipPayloadItem {
  payload: ChannelChartRow;
}

interface ChannelTooltipProps {
  active?: boolean;
  payload?: readonly CustomTooltipPayloadItem[];
}

function formatAxisRupiah(value: number): string {
  if (value >= 1000000) {
    const millions = value / 1000000;
    const formatted = Number.isInteger(millions)
      ? String(millions)
      : millions.toFixed(1).replace(".", ",");
    return `${formatted}jt`;
  }
  if (value >= 1000) {
    return `${Math.round(value / 1000)}rb`;
  }
  return String(value);
}

function ChannelRevenueTooltip({ active, payload }: ChannelTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const datum = payload[0]?.payload;
  if (!datum) {
    return null;
  }

  return (
    <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-lg">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          style={{ backgroundColor: datum.fill }}
          className="h-2.5 w-2.5 rounded-full"
        />
        <p className="text-xs font-bold text-[var(--text-primary)]">
          {datum.label}
        </p>
      </div>
      <p className="price-idr tabular-nums mt-1.5 text-sm font-bold text-[var(--text-primary)]">
        {formatIDR(datum.revenue)}
      </p>
      <p className="price-idr tabular-nums mt-0.5 text-[11px] text-[var(--text-secondary)]">
        {datum.sharePercent.toFixed(1).replace(".", ",")}% dari total ·{" "}
        {datum.orderCount} pesanan ({datum.itemsSold} kue)
      </p>
    </div>
  );
}

export interface ChannelChartProps {
  data: ChannelRevenueDatum[];
  periodLabel: string;
  totalRevenue: number;
}

export function ChannelChart({
  data,
  periodLabel,
  totalRevenue,
}: ChannelChartProps) {
  const isClientReady = useStoreReady();

  const chartRows: ChannelChartRow[] = data.map((item) => ({
    ...item,
    sharePercent: totalRevenue > 0 ? (item.revenue / totalRevenue) * 100 : 0,
    fill: CHANNEL_BAR_COLORS[item.channel],
  }));

  return (
    <section
      aria-labelledby="channel-chart-heading"
      className="flex flex-col rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-5 shadow-2xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2
            id="channel-chart-heading"
            className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
          >
            Proporsi Omzet per Kanal
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Perbandingan performa 5 kanal penjualan ({periodLabel})
          </p>
        </div>

        <p className="price-idr tabular-nums rounded-lg bg-[var(--bg-cream)] px-2.5 py-1 text-xs font-bold text-[var(--text-primary)]">
          Total: {formatIDR(totalRevenue)}
        </p>
      </div>

      {/* Explicit Height Container for Recharts ResponsiveContainer */}
      <div className="mt-4 h-[260px] w-full min-w-0 sm:h-[280px]">
        {isClientReady ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartRows}
              margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
              barCategoryGap="24%"
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#EAE2D6"
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6E5D52", fontSize: 12, fontWeight: 600 }}
                interval={0}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={formatAxisRupiah}
                tick={{ fill: "#6E5D52", fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: "#FAF7F2", radius: 8 }}
                content={<ChannelRevenueTooltip />}
              />
              <Bar dataKey="revenue" radius={[8, 8, 0, 0]} maxBarSize={54}>
                {chartRows.map((entry) => (
                  <Cell key={entry.channel} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-xl border border-dashed border-[var(--border-warm)] bg-[var(--bg-cream)]/60 text-xs text-[var(--text-secondary)]">
            Memuat grafik omzet multi-channel...
          </div>
        )}
      </div>

      {/* Compact Channel Share Breakdown Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-warm)] pt-4 sm:grid-cols-5">
        {chartRows.map((row) => (
          <div
            key={row.channel}
            className="rounded-xl bg-[var(--bg-cream)]/70 px-2.5 py-2"
          >
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                style={{ backgroundColor: row.fill }}
                className="h-2 w-2 shrink-0 rounded-full"
              />
              <span className="truncate text-[11px] font-semibold text-[var(--text-secondary)]">
                {row.label}
              </span>
            </div>
            <p className="price-idr tabular-nums mt-1 text-xs font-bold text-[var(--text-primary)]">
              {formatIDR(row.revenue)}
            </p>
            <p className="price-idr tabular-nums text-[10px] font-medium text-[var(--text-muted)]">
              {row.sharePercent.toFixed(1).replace(".", ",")}% ·{" "}
              {row.orderCount} order
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
