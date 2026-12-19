"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

const NAV_ANCHORS = [
  { label: "Menu", href: "#katalog" },
  { label: "Hampers", href: "#hampers" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Tentang Kami", href: "#tentang-kami" },
  { label: "Lokasi", href: "#lokasi" },
] as const;

export interface NavbarProps {
  onOpenCart?: () => void;
}

export function Navbar({ onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isStoreReady = useStoreReady();
  const setCartOpen = useJenjuStore((state) => state.setCartOpen);
  const totalCartItems = useJenjuStore((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  );

  const visibleCount = isStoreReady ? totalCartItems : 0;

  const handleCartClick = () => {
    if (onOpenCart) {
      onOpenCart();
      return;
    }
    setCartOpen(true);
  };

  return (
    <header
      className={cn(
        "sticky z-40 w-full border-b border-stone-200 bg-white/95 backdrop-blur-md",
        IS_DEMO_MODE ? "top-0 sm:top-10" : "top-0"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          <span className="text-lg font-extrabold tracking-tight text-stone-900 sm:text-xl">
            {BAKERY_INFO.brandName}
          </span>
          <span className="hidden rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600 sm:inline-block">
            Sejak {BAKERY_INFO.foundedYear}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ANCHORS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center rounded-lg px-3.5 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Cart & Mobile Menu */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="default"
            onClick={handleCartClick}
            aria-label={
              visibleCount > 0
                ? `Buka keranjang belanja, ${visibleCount} item`
                : "Buka keranjang belanja"
            }
            className="min-w-11 px-3 sm:px-4"
          >
            <ShoppingBag
              className="h-4 w-4 text-amber-800"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              className={cn(
                "price-idr tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold",
                visibleCount > 0
                  ? "bg-amber-800 text-white"
                  : "bg-stone-100 text-stone-600"
              )}
            >
              {visibleCount}
            </span>
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Buka menu navigasi"
                className="lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[82vw] max-w-xs">
              <SheetHeader>
                <SheetTitle>{BAKERY_INFO.brandName}</SheetTitle>
                <SheetDescription>
                  Taman Poris Gaga, Tangerang · Sejak {BAKERY_INFO.foundedYear}
                </SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Navigasi mobile"
                className="flex flex-col gap-1 p-4"
              >
                {NAV_ANCHORS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto border-t border-stone-200 bg-stone-50 p-4 text-xs text-stone-600">
                <p className="font-semibold text-stone-900">Jam Buka</p>
                <p className="mt-1">
                  {BAKERY_INFO.operatingHours.weekdayLabel}:{" "}
                  {BAKERY_INFO.operatingHours.weekdayHours}
                </p>
                <p>
                  {BAKERY_INFO.operatingHours.holidayLabel}:{" "}
                  {BAKERY_INFO.operatingHours.holidayHours}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
