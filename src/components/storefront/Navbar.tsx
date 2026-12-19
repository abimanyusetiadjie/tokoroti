"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, Search, ShoppingBag, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

const NAV_LINKS = [
  { href: "#terlaris", label: "Terlaris" },
  { href: "#katalog", label: "Menu Lengkap" },
  { href: "#hampers", label: "Hampers" },
  { href: "#acara", label: "Untuk Acara" },
  { href: "#cara-pesan", label: "Cara Pesan" },
  { href: "#tentang-kami", label: "Tentang Kami" },
  { href: "#lokasi", label: "Lokasi" },
] as const;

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
    <>
      {/* Top Promo Announcement Bar — Deep Forest Green (Milk Bar-inspired) */}
      <div className="w-full bg-forest px-4 py-2 text-center text-white">
        <p className="mx-auto max-w-7xl font-display text-[11px] font-extrabold tracking-widest uppercase sm:text-xs">
          Pesan Langsung Lebih Hemat{" "}
          <span className="text-orange-300">Rp6.000–Rp14.000/Kotak</span>{" "}
          <span className="hidden sm:inline">
            &middot; Fresh Baked Setiap Hari Mulai 06.30 WIB
          </span>
        </p>
      </div>

      {/* Two-Tier Sticky White Header with Centered Real Jenju Bakery Logo */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b border-forest/12 bg-white/95 backdrop-blur-md",
          IS_DEMO_MODE && "sm:top-10"
        )}
      >
        {/* Tier 1: Utility Icons Left | Centered Jenju Bakery Logo | Utility Icons Right */}
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-3 sm:px-6 lg:px-8">
          {/* Left utilities */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <a
              href="#lokasi"
              aria-label="Lokasi toko Taman Poris Gaga"
              className="inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <MapPin className="h-4.5 w-4.5 shrink-0 text-bakery-orange" aria-hidden="true" />
              <span className="hidden text-xs font-bold tracking-wide text-forest lg:inline">
                Poris Gaga, Tangerang
              </span>
            </a>
          </div>

          {/* Center: Authentic Jenju Bakery Logo */}
          <div className="flex justify-center">
            <Link
              href="/"
              aria-label="Jenju Bakery — Kembali ke Beranda"
              className="inline-flex items-center justify-center rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={520}
                height={439}
                priority
                className="h-11 w-auto object-contain sm:h-12"
              />
            </Link>
          </div>

          {/* Right utilities: Search + Cart */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={handleJumpToSearch}
              aria-label="Cari menu kue"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Buka keranjang belanja (${totalItems} item)`}
              className="relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border-2 border-forest bg-white px-3 text-xs font-bold text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:px-3.5"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden font-display tracking-wider uppercase sm:inline">
                Keranjang
              </span>
              <span
                className={cn(
                  "price-idr tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold transition-colors",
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

        {/* Tier 2: Desktop Centered Uppercase Category Navigation */}
        <nav
          aria-label="Navigasi utama Jenju Bakery"
          className="hidden h-10 items-center justify-center gap-6 border-t border-forest/8 bg-white px-6 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-xs font-extrabold tracking-widest text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Collapsible Navigation Drawer */}
        {mobileMenuOpen ? (
          <nav
            aria-label="Navigasi mobile"
            className="border-t border-forest/10 bg-cream/60 px-4 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-lg border border-forest/10 bg-white px-3 font-display text-xs font-extrabold tracking-wider text-forest uppercase transition-colors hover:bg-forest hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
