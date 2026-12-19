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

interface NavAnchor {
  label: string;
  href: string;
}

const NAV_ANCHORS: readonly NavAnchor[] = [
  { label: "Menu", href: "#katalog" },
  { label: "Hampers", href: "#hampers" },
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
        "sticky z-40 w-full border-b border-[var(--border-warm)] bg-[var(--bg-cream)]/95 backdrop-blur-md",
        IS_DEMO_MODE ? "top-0 sm:top-10" : "top-0"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)] rounded-lg"
        >
          <span className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-caramel)] sm:text-2xl">
            {BAKERY_INFO.brandName}
          </span>
          <span className="hidden rounded-full border border-[var(--border-warm)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)] sm:inline-flex">
            Sejak {BAKERY_INFO.foundedYear}
          </span>
        </Link>

        {/* Desktop Anchor Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ANCHORS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-lg px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Cart + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant="outline"
            size="default"
            onClick={handleCartClick}
            aria-label={
              visibleCount > 0
                ? `Buka keranjang belanja, ${visibleCount} kue dipilih`
                : "Buka keranjang belanja"
            }
            className="relative min-w-11 px-3 sm:px-4"
          >
            <ShoppingBag
              className="h-5 w-5 text-[var(--accent-caramel)]"
              aria-hidden="true"
            />
            <span className="hidden text-sm font-semibold sm:inline">
              Keranjang
            </span>
            {visibleCount > 0 ? (
              <span className="price-idr tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-caramel)] px-1.5 text-[11px] font-bold text-white">
                {visibleCount}
              </span>
            ) : (
              <span className="price-idr tabular-nums hidden h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-soft)] px-1.5 text-[11px] font-semibold text-[var(--text-secondary)] sm:inline-flex">
                0
              </span>
            )}
          </Button>

          {/* Mobile Hamburger Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Buka menu navigasi"
                className="md:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[82vw] max-w-xs">
              <SheetHeader>
                <SheetTitle>{BAKERY_INFO.brandName}</SheetTitle>
                <SheetDescription>
                  Taman Poris Gaga, Cipondoh · Sejak {BAKERY_INFO.foundedYear}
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
                    className="flex min-h-11 items-center rounded-xl px-4 py-2.5 text-base font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-caramel)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto border-t border-[var(--border-warm)] bg-[var(--bg-cream)]/70 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <p className="font-semibold text-[var(--text-primary)]">
                  Jam Operasional
                </p>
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
