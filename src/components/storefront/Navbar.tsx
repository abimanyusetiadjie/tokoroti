"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Search,
  ShoppingBag,
} from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";
import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import { ProductSearchDialog } from "@/components/storefront/ProductSearchDialog";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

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

const MOBILE_DRAWER_LINKS = [
  {
    href: "#terlaris",
    label: "Favorit Keluarga",
    hint: "Bika Ambon, Bolu Marmer & Brownies terlaris",
  },
  {
    href: "#katalog",
    label: "Semua Menu Kue (28 Pilihan)",
    hint: "Lihat harga langsung hemat Rp6rb–Rp14rb",
  },
  {
    href: "#acara",
    label: "Momen & Acara Keluarga",
    hint: "Arisan, buah tangan saudara & hari raya",
  },
  {
    href: "#hampers",
    label: "Paket Hampers & Snack Acara",
    hint: "Bisa tambah Kartu Ucapan (+Rp3.000)",
  },
  {
    href: "#cara-pesan",
    label: "Cara Pesan Mudah",
    hint: "3 langkah cepat langsung ke WhatsApp",
  },
  {
    href: "#tentang-kami",
    label: "Cerita Dapur Kami",
    hint: "Resep keluarga sejak 2015 · 100% Halal",
  },
] as const;

export interface NavbarProps {
  availableImageMap?: Record<string, boolean>;
}

export function Navbar({ availableImageMap = {} }: NavbarProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const setCartOpen = useJenjuStore((state) => state.setCartOpen);

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const totalItems = isStoreReady
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const waInquiryUrl = buildBulkOrderInquiryUrl(
    "Pesanan Kue Rumahan Jenju Bakery"
  );

  const handleMobileNavSelect = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace(/^#/, "");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b border-forest/12 bg-white/98 backdrop-blur-md",
          IS_DEMO_MODE && "sm:top-8"
        )}
      >
        {/* Compact Header:
            Mobile: Hamburger only (left) | Centered Logo | Search + Cart (right) — NO Maps icon in top bar
            Desktop: 4 Links (left) | Centered Logo | 3 Links + Search + Cart (right) */}
        <div className="mx-auto grid h-[52px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-2.5 sm:h-16 sm:px-6 lg:px-8">
          {/* Left: Mobile Hamburger ONLY | Desktop Left Links */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Buka menu navigasi"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange lg:hidden"
            >
              <Menu className="h-5 w-5 stroke-[2]" aria-hidden="true" />
            </button>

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

          {/* Right: Live Search Button + Cart Button */}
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
                onClick={() => setSearchOpen(true)}
                aria-label="Cari menu kue"
                className="inline-flex h-11 w-10 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
              >
                <Search
                  className="h-[19px] w-[19px] stroke-[2]"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={`Buka keranjang belanja (${totalItems} item)`}
                className="relative inline-flex h-11 w-10 cursor-pointer items-center justify-center rounded-lg text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange sm:h-10 sm:w-auto sm:gap-2 sm:border-2 sm:border-forest sm:bg-white sm:px-3 sm:hover:bg-forest sm:hover:text-white"
              >
                <ShoppingBag
                  className="h-[19px] w-[19px] shrink-0 stroke-[2] sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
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
      </header>

      {/* Upgraded Mobile Slide-In Hamburger Navigation Drawer (Radix Sheet) */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          side="left"
          className="w-[86vw] max-w-sm overflow-hidden p-0"
        >
          <SheetHeader className="bg-cream/60 px-5 py-4 pr-14">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={520}
                height={439}
                className="h-10 w-auto object-contain"
              />
              <div>
                <SheetTitle className="text-base">Jenju Bakery</SheetTitle>
                <SheetDescription className="text-xs">
                  Dapur Rumahan · Sejak {BAKERY_INFO.foundedYear}
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            {/* Primary Navigation List */}
            <nav aria-label="Menu navigasi mobile">
              <p className="mb-2 px-1.5 font-display text-[11px] font-black tracking-widest text-[var(--text-muted)] uppercase">
                Jelajahi Menu
              </p>
              <ul className="space-y-1">
                {MOBILE_DRAWER_LINKS.map((item) => (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => handleMobileNavSelect(item.href)}
                      className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                    >
                      <div className="min-w-0">
                        <span className="block font-display text-sm font-black tracking-tight text-forest uppercase">
                          {item.label}
                        </span>
                        <span className="block text-[11px] text-[var(--text-secondary)]">
                          {item.hint}
                        </span>
                      </div>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-bakery-orange"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Lokasi Toko & Google Maps Section (Moved neatly inside Hamburger Menu!) */}
            <div className="mt-5 rounded-2xl border border-forest/15 bg-cream/70 p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest text-cream">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-black tracking-wider text-forest uppercase">
                    Lokasi Toko &amp; Google Maps
                  </p>
                  <p className="text-[11px] font-semibold text-leaf">
                    Taman Poris Gaga, Cipondoh
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {BAKERY_INFO.address.full}
              </p>

              <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-forest">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-bakery-orange"
                  aria-hidden="true"
                />
                <span>
                  Sen–Sab {BAKERY_INFO.operatingHours.weekdayHours} · Min{" "}
                  {BAKERY_INFO.operatingHours.holidayHours}
                </span>
              </div>

              <div className="mt-3.5 flex flex-col gap-2">
                <Button
                  asChild
                  variant="orange"
                  size="sm"
                  className="w-full font-display text-xs font-black tracking-wider uppercase"
                >
                  <a
                    href={BAKERY_INFO.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Buka Google Maps</span>
                  </a>
                </Button>

                <button
                  type="button"
                  onClick={() => handleMobileNavSelect("#lokasi")}
                  className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center rounded-lg border border-forest/20 bg-white px-3 text-xs font-bold text-forest transition-colors hover:bg-sage/60"
                >
                  Lihat Info Pengiriman &amp; Jam Buka
                </button>
              </div>
            </div>
          </div>

          <SheetFooter className="bg-white px-4 py-3.5">
            {totalItems > 0 ? (
              <Button
                variant="default"
                size="default"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.setTimeout(() => setCartOpen(true), 160);
                }}
                className="w-full font-display text-xs font-black tracking-widest uppercase"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Buka Keranjang ({totalItems} Kue)</span>
              </Button>
            ) : (
              <Button
                asChild
                variant="whatsapp"
                size="default"
                className="w-full font-display text-xs font-black tracking-widest uppercase"
              >
                <a
                  href={waInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tanya Admin via WhatsApp</span>
                </a>
              </Button>
            )}
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Instant Live Search Modal (Mobile & Desktop) */}
      <ProductSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        availableImageMap={availableImageMap}
      />
    </>
  );
}
