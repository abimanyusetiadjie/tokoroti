"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, Search, ShoppingBag, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

const LEFT_NAV_LINKS = [
  { href: "#terlaris", label: "Favorit" },
  { href: "#katalog", label: "Menu Kue" },
  { href: "#acara", label: "Momen" },
  { href: "#hampers", label: "Hampers" },
] as const;

const RIGHT_NAV_LINKS = [
  { href: "#cara-pesan", label: "Cara Pesan" },
  { href: "#tentang-kami", label: "Cerita Kami" },
  { href: "#lokasi", label: "Lokasi" },
] as const;

const ALL_NAV_LINKS = [...LEFT_NAV_LINKS, ...RIGHT_NAV_LINKS] as const;

export function Navbar() {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const setCartOpen = useJenjuStore((state) => state.setCartOpen);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const totalItems = isStoreReady
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const handleJumpToSearch = () => {
    setMobileMenuOpen(false);
    const searchInput = document.getElementById("catalog-search-input");
    if (searchInput) {
      searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => {
        (searchInput as HTMLInputElement).focus();
      }, 350);
      return;
    }
    const catalog = document.getElementById("katalog");
    catalog?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-forest/12 bg-white/98 backdrop-blur-md",
        IS_DEMO_MODE && "sm:top-8"
      )}
    >
      {/* Milk Bar-style Compact Header: 52px mobile (icons L/R + centered logo), 64px desktop */}
      <div className="mx-auto grid h-[52px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-2.5 sm:h-16 sm:px-6 lg:px-8">
        {/* Left: Mobile Hamburger + Location Pin (like Milk Bar) | Desktop Left Links */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex h-11 w-10 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#lokasi"
            aria-label="Lokasi toko Taman Poris Gaga"
            className="inline-flex h-11 w-9 items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:hidden"
          >
            <MapPin className="h-[19px] w-[19px] stroke-[1.8]" aria-hidden="true" />
          </a>

          <nav
            aria-label="Navigasi menu utama"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {LEFT_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-xs font-extrabold tracking-widest text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Center: Authentic Jenju Bakery Logo */}
        <div className="flex justify-center">
          <Link
            href="/"
            aria-label="Jenju Bakery — Kembali ke Beranda"
            className="inline-flex items-center justify-center rounded-lg px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
          >
            <Image
              src="/images/logo-jenju.webp"
              alt="Jenju Bakery"
              width={520}
              height={439}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>
        </div>

        {/* Right: Mobile Clean Icon-Only Search & Cart (like Milk Bar) | Desktop Nav + Cart Pill */}
        <div className="flex items-center justify-end gap-0.5 sm:gap-2 lg:gap-4">
          <nav
            aria-label="Navigasi informasi toko"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {RIGHT_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-xs font-extrabold tracking-widest text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={handleJumpToSearch}
              aria-label="Cari menu kue"
              className="inline-flex h-11 w-10 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <Search className="h-[19px] w-[19px] stroke-[1.8]" aria-hidden="true" />
            </button>

            {/* Mobile: sleek icon-only bag with orange count badge; Desktop: bordered KERANJANG pill */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Buka keranjang belanja (${totalItems} item)`}
              className="relative inline-flex h-11 w-10 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:h-10 sm:w-auto sm:gap-2 sm:border-2 sm:border-forest sm:bg-white sm:px-3 sm:hover:bg-forest sm:hover:text-white"
            >
              <ShoppingBag className="h-[19px] w-[19px] shrink-0 stroke-[1.8] sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="hidden font-display text-xs font-bold tracking-wider uppercase sm:inline">
                Keranjang
              </span>
              <span
                className={cn(
                  "price-idr tabular-nums inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold transition-colors sm:static sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]",
                  "absolute top-1.5 right-0.5 sm:top-auto sm:right-auto",
                  totalItems > 0
                    ? "bg-bakery-orange text-white"
                    : "bg-sage text-forest"
                )}
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen ? (
        <nav
          aria-label="Navigasi mobile"
          className="border-t border-forest/10 bg-cream/85 px-4 py-3.5 shadow-lg lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ALL_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-lg border border-forest/12 bg-white px-3 font-display text-xs font-extrabold tracking-wider text-forest uppercase transition-colors hover:bg-forest hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
