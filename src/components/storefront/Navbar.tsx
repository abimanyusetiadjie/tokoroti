"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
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

const LEFT_ANCHORS: readonly NavAnchor[] = [
  { label: "Menu", href: "#katalog" },
  { label: "Hampers", href: "#hampers" },
] as const;

const RIGHT_ANCHORS: readonly NavAnchor[] = [
  { label: "Cerita", href: "#tentang-kami" },
  { label: "Lokasi", href: "#lokasi" },
] as const;

const ALL_ANCHORS: readonly NavAnchor[] = [...LEFT_ANCHORS, ...RIGHT_ANCHORS];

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
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-4 sm:h-[74px] sm:px-6 lg:px-8">
        {/* Left: Mobile Menu Trigger OR Desktop Left Nav */}
        <div className="flex items-center justify-start">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Buka menu navigasi"
                className="-ml-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:text-[var(--accent-caramel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] md:hidden"
              >
                <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[82vw] max-w-xs">
              <SheetHeader>
                <SheetTitle className="tracking-[0.12em] uppercase">
                  {BAKERY_INFO.brandName}
                </SheetTitle>
                <SheetDescription>
                  Taman Poris Gaga · Sejak {BAKERY_INFO.foundedYear}
                </SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Navigasi mobile"
                className="flex flex-col divide-y divide-[var(--border-warm)] px-5 py-3"
              >
                {ALL_ANCHORS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-12 items-center font-display text-xl font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-caramel)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto border-t border-[var(--border-warm)] bg-[var(--bg-cream)] px-5 py-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-gold)] uppercase">
                  Jam Operasional
                </p>
                <p className="mt-2">
                  {BAKERY_INFO.operatingHours.weekdayLabel}:{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    {BAKERY_INFO.operatingHours.weekdayHours}
                  </span>
                </p>
                <p className="mt-0.5">
                  {BAKERY_INFO.operatingHours.holidayLabel}:{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    {BAKERY_INFO.operatingHours.holidayHours}
                  </span>
                </p>
              </div>
            </SheetContent>
          </Sheet>

          <nav
            aria-label="Navigasi utama kiri"
            className="hidden items-center gap-7 md:flex"
          >
            {LEFT_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-[11px] font-semibold tracking-[0.2em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Center: Symmetrical Maison Wordmark */}
        <div className="flex justify-center">
          <Link
            href="/"
            className="group flex flex-col items-center justify-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
          >
            <span className="font-display text-xl font-semibold tracking-[0.14em] whitespace-nowrap text-[var(--text-primary)] uppercase transition-colors group-hover:text-[var(--accent-caramel)] sm:text-[26px]">
              {BAKERY_INFO.brandName}
            </span>
            <span className="hidden font-display text-[11px] italic tracking-[0.08em] text-[var(--text-secondary)] sm:block">
              Est. {BAKERY_INFO.foundedYear} · Taman Poris Gaga
            </span>
          </Link>
        </div>

        {/* Right: Desktop Right Nav + Minimalist Cart Action */}
        <div className="flex items-center justify-end gap-6">
          <nav
            aria-label="Navigasi utama kanan"
            className="hidden items-center gap-7 md:flex"
          >
            {RIGHT_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-[11px] font-semibold tracking-[0.2em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleCartClick}
            aria-label={
              visibleCount > 0
                ? `Buka keranjang belanja, ${visibleCount} kue dipilih`
                : "Buka keranjang belanja"
            }
            className="-mr-2 inline-flex min-h-11 cursor-pointer items-center gap-2 px-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-caramel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] sm:mr-0"
          >
            <span className="relative inline-flex items-center justify-center">
              <ShoppingBag
                className="h-5 w-5 stroke-[1.5]"
                aria-hidden="true"
              />
              {visibleCount > 0 ? (
                <span className="price-idr tabular-nums absolute -top-1.5 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--text-primary)] px-1 text-[10px] font-semibold text-[#FAF7F2] sm:hidden">
                  {visibleCount}
                </span>
              ) : null}
            </span>

            <span className="hidden text-[11px] font-semibold tracking-[0.18em] uppercase sm:inline">
              Keranjang
              <span className="price-idr tabular-nums ml-1 text-[var(--accent-caramel)]">
                ({visibleCount})
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
