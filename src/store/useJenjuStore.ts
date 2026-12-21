"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { MARKETPLACE_ADMIN_FEE_RATE } from "@/data/bakery-info";
import {
  CSV_IMPORT_BATCH_TEMPLATE,
  createInitialOrders,
  createInitialWarehouseStock,
} from "@/data/mock-dashboard";
import { calculateCartTotals, formatTimeWIB } from "@/lib/formatters";
import type {
  CartItem,
  OrderLineItem,
  OrderRecord,
  PaymentMethod,
  PosOrderItem,
  ProductCategory,
  StorefrontOrderPayload,
  WarehouseItem,
} from "@/types";

export const JENJU_STORAGE_KEY = "jenju-bakery-demo-v2";

interface StockDeductionInput {
  stockItemId?: string;
  quantity: number;
}

function applyStockDeductions(
  stockList: WarehouseItem[],
  deductions: StockDeductionInput[],
  updatedLabel: string
): WarehouseItem[] {
  const deductionMap = new Map<string, number>();

  for (const entry of deductions) {
    if (!entry.stockItemId || entry.quantity <= 0) {
      continue;
    }
    const prev = deductionMap.get(entry.stockItemId) ?? 0;
    deductionMap.set(entry.stockItemId, prev + entry.quantity);
  }

  if (deductionMap.size === 0) {
    return stockList;
  }

  return stockList.map((item) => {
    const deductQty = deductionMap.get(item.id);
    if (!deductQty) {
      return item;
    }

    return {
      ...item,
      currentStock: Math.max(0, item.currentStock - deductQty),
      lastUpdated: updatedLabel,
    };
  });
}

function summarizeLineItems(
  items: OrderLineItem[],
  includeGreetingCard?: boolean
): string {
  const parts = items.map((item) => {
    const shortName = item.name.replace(/\s*\([^)]*\)\s*/g, "").trim();
    return `${item.quantity}x ${shortName}`;
  });

  const baseSummary = parts.join(", ");
  return includeGreetingCard
    ? `${baseSummary} (+Kartu Ucapan)`
    : baseSummary;
}

function generateOrderId(prefix: string, sequence: number): string {
  const padded = String(sequence).padStart(3, "0");
  const timeSuffix = String(Date.now()).slice(-3);
  return `${prefix}-${padded}${timeSuffix}`;
}

export interface JenjuStoreState {
  cart: CartItem[];
  orders: OrderRecord[];
  warehouseStock: WarehouseItem[];
  hasImportedCsv: boolean;
  csvImportCount: number;
  _hasHydrated: boolean;
  isCartOpen: boolean;
  hasOpenedCart: boolean;
  selectedCategory: "all" | ProductCategory;

  // Hydration & ephemeral UI flags (not persisted)
  setHasHydrated: (hydrated: boolean) => void;
  setCartOpen: (open: boolean) => void;
  setSelectedCategory: (category: "all" | ProductCategory) => void;

  // Cart actions
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;

  // Dual-surface sync: Storefront (/) -> Owner Dashboard (/demo-owner)
  submitStorefrontOrder: (
    payload: StorefrontOrderPayload
  ) => OrderRecord | null;

  // Dashboard interactive actions (/demo-owner)
  submitPosOrder: (
    items: PosOrderItem[],
    paymentMethod: PaymentMethod,
    customerName?: string
  ) => OrderRecord | null;
  simulateMarketplaceCsvImport: () => OrderRecord[];
  restockWarehouseItem: (id: string, amount?: number) => void;
  resetDemoData: () => void;
}

type PersistedJenjuSlice = Pick<
  JenjuStoreState,
  "cart" | "orders" | "warehouseStock" | "hasImportedCsv" | "csvImportCount"
>;

export const useJenjuStore = create<JenjuStoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      orders: createInitialOrders(),
      warehouseStock: createInitialWarehouseStock(),
      hasImportedCsv: false,
      csvImportCount: 0,
      _hasHydrated: false,
      isCartOpen: false,
      hasOpenedCart: false,
      selectedCategory: "all",

      setHasHydrated: (hydrated) => {
        set({ _hasHydrated: hydrated });
      },

      setCartOpen: (open) => {
        set((state) => ({
          isCartOpen: open,
          hasOpenedCart: state.hasOpenedCart || open,
        }));
      },

      setSelectedCategory: (category) => {
        set({ selectedCategory: category });
      },

      addToCart: (item, quantity = 1) => {
        const safeQty = Math.max(1, Math.round(quantity));

        set((state) => {
          const existingIndex = state.cart.findIndex(
            (cartItem) => cartItem.cartKey === item.cartKey
          );

          if (existingIndex >= 0) {
            const updatedCart = state.cart.map((cartItem, index) =>
              index === existingIndex
                ? { ...cartItem, quantity: cartItem.quantity + safeQty }
                : cartItem
            );
            return { cart: updatedCart };
          }

          return {
            cart: [...state.cart, { ...item, quantity: safeQty }],
          };
        });
      },

      updateQuantity: (cartKey, delta) => {
        set((state) => {
          const nextCart = state.cart
            .map((cartItem) =>
              cartItem.cartKey === cartKey
                ? { ...cartItem, quantity: cartItem.quantity + delta }
                : cartItem
            )
            .filter((cartItem) => cartItem.quantity > 0);

          return { cart: nextCart };
        });
      },

      removeFromCart: (cartKey) => {
        set((state) => ({
          cart: state.cart.filter((cartItem) => cartItem.cartKey !== cartKey),
        }));
      },

      clearCart: () => {
        set({ cart: [] });
      },

      submitStorefrontOrder: (payload) => {
        const state = get();
        if (state.cart.length === 0) {
          return null;
        }

        const now = new Date();
        const timeLabel = formatTimeWIB(now);
        const totals = calculateCartTotals(
          state.cart,
          payload.includeGreetingCard
        );

        const orderItems: OrderLineItem[] = state.cart.map((item) => ({
          productId: item.productId,
          name: item.name,
          variantLabel: item.variantLabel,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          stockItemId: item.stockItemId,
        }));

        const newOrder: OrderRecord = {
          id: generateOrderId("WEB", state.orders.length + 1),
          timestamp: now.toISOString(),
          timeLabel,
          customerName: payload.customerName.trim() || "Pelanggan Website",
          channel: "DIRECT_WEB",
          items: orderItems,
          itemsSummary: summarizeLineItems(
            orderItems,
            payload.includeGreetingCard
          ),
          totalQty: totals.totalQty,
          totalAmount: totals.totalAmount,
          estimatedAdminSaved: Math.round(
            totals.totalAmount * MARKETPLACE_ADMIN_FEE_RATE
          ),
          status: "BARU",
          deliveryMethod: payload.deliveryMethod,
          includeGreetingCard: payload.includeGreetingCard,
        };

        const nextStock = applyStockDeductions(
          state.warehouseStock,
          orderItems,
          timeLabel
        );

        set({
          orders: [newOrder, ...state.orders],
          warehouseStock: nextStock,
          cart: [],
        });

        return newOrder;
      },

      submitPosOrder: (items, paymentMethod, customerName) => {
        const validItems = items.filter((item) => item.quantity > 0);
        if (validItems.length === 0) {
          return null;
        }

        const state = get();
        const now = new Date();
        const timeLabel = formatTimeWIB(now);

        const orderItems: OrderLineItem[] = validItems.map((item) => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          stockItemId: item.stockItemId,
        }));

        const totalQty = orderItems.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        const totalAmount = orderItems.reduce(
          (sum, item) => sum + item.unitPrice * item.quantity,
          0
        );

        const newOrder: OrderRecord = {
          id: generateOrderId("POS", state.orders.length + 1),
          timestamp: now.toISOString(),
          timeLabel,
          customerName:
            customerName?.trim() || "Pembeli Walk-in (Kasir Toko)",
          channel: "WALK_IN",
          items: orderItems,
          itemsSummary: summarizeLineItems(orderItems),
          totalQty,
          totalAmount,
          estimatedAdminSaved: 0,
          status: "SELESAI",
          paymentMethod,
        };

        const nextStock = applyStockDeductions(
          state.warehouseStock,
          orderItems,
          timeLabel
        );

        set({
          orders: [newOrder, ...state.orders],
          warehouseStock: nextStock,
        });

        return newOrder;
      },

      simulateMarketplaceCsvImport: () => {
        const state = get();
        const batchNumber = state.csvImportCount + 1;
        const now = new Date();
        const timeLabel = formatTimeWIB(now);

        const importedOrders: OrderRecord[] = CSV_IMPORT_BATCH_TEMPLATE.map(
          (template) => {
            const lineItems: OrderLineItem[] = template.items.map((item) => ({
              ...item,
            }));
            const totalQty = lineItems.reduce(
              (sum, item) => sum + item.quantity,
              0
            );
            const totalAmount = lineItems.reduce(
              (sum, item) => sum + item.unitPrice * item.quantity,
              0
            );

            return {
              id: `CSV-B${batchNumber}-${template.codeSuffix}`,
              timestamp: now.toISOString(),
              timeLabel,
              customerName: template.customerName,
              channel: template.channel,
              items: lineItems,
              itemsSummary: template.itemsSummary,
              totalQty,
              totalAmount,
              estimatedAdminSaved: 0,
              status: "DIPROSES",
            };
          }
        );

        const allImportedLines = importedOrders.flatMap((order) => order.items);
        const nextStock = applyStockDeductions(
          state.warehouseStock,
          allImportedLines,
          timeLabel
        );

        set({
          orders: [...importedOrders, ...state.orders],
          warehouseStock: nextStock,
          hasImportedCsv: true,
          csvImportCount: batchNumber,
        });

        return importedOrders;
      },

      restockWarehouseItem: (id, amount) => {
        const updatedLabel = formatTimeWIB();

        set((state) => ({
          warehouseStock: state.warehouseStock.map((item) => {
            if (item.id !== id) {
              return item;
            }
            const restockQty =
              amount !== undefined && amount > 0
                ? Math.round(amount)
                : item.restockStep;

            return {
              ...item,
              currentStock: item.currentStock + restockQty,
              lastUpdated: updatedLabel,
            };
          }),
        }));
      },

      resetDemoData: () => {
        set({
          cart: [],
          orders: createInitialOrders(),
          warehouseStock: createInitialWarehouseStock(),
          hasImportedCsv: false,
          csvImportCount: 0,
        });
      },
    }),
    {
      name: JENJU_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state): PersistedJenjuSlice => ({
        cart: state.cart,
        orders: state.orders,
        warehouseStock: state.warehouseStock,
        hasImportedCsv: state.hasImportedCsv,
        csvImportCount: state.csvImportCount,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

const noopSubscribe = () => () => {};

/**
 * Guaranteed SSR + React 19 hydration-safe readiness check for persisted Zustand state.
 * Returns `false` during SSR and the initial client hydration pass even when synchronous
 * `localStorage` rehydration has already completed, preventing hydration mismatches.
 */
export function useStoreReady(): boolean {
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const hasHydrated = useJenjuStore((state) => state._hasHydrated);
  return isClient && hasHydrated;
}
