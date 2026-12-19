"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";
import { buildBulkOrderInquiryUrl } from "@/lib/whatsapp";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import type { CategoryFilterValue } from "@/components/storefront/CategoryTabs";
import { ProductSearchDialog } from "@/components/storefront/ProductSearchDialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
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

interface MenuVisualCategory {
  id: CategoryFilterValue;
  label: string;
  image: string;
  accent?: boolean;
}

const MENU_VISUAL_GRID: readonly MenuVisualCategory[] = [
  {
    id: "bika-ambon",
    label: "Bika Ambon",
    image: "/images/products/bika-sedang.webp",
  },
  {
    id: "aneka-bolu",
    label: "Aneka Bolu",
    image: "/images/products/bolu-marmer.webp",
  },
  {
    id: "brownies-lapis",
    label: "Brownies & Lapis",
    image: "/images/products/brownies-almond.webp",
  },
  {
    id: "rolen-roti",
    label: "Rolen & Roti",
    image: "/images/products/rolen-pisang.webp",
  },
  {
    id: "hampers-kue-kering",
    label: "Hampers",
    image: "/images/products/hampers-natal.webp",
  },
  {
    id: "all",
    label: "Lihat Semua",
    image: "/images/products/bika-besar.webp",
    accent: true,
  },
] as const;

export interface NavbarProps {
  availableImageMap?: Record<string, boolean>;
}

export function Navbar({ availableImageMap = {} }: NavbarProps) {
  const isStoreReady = useStoreReady();
  const cart = useJenjuStore((state) => state.cart);
  const setCartOpen = useJenjuStore((state) => state.setCartOpen);
  const setSelectedCategory = useJenjuStore(
    (state) => state.setSelectedCategory
  );

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [openAccordion, setOpenAccordion] = React.useState<
    "menu" | "lokasi" | null
  >(null);

  const totalItems = isStoreReady
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const waInquiryUrl = buildBulkOrderInquiryUrl(
    "Pesan Cepat Kue Rumahan Jenju Bakery"
  );

  const handleMobileMenuChange = (nextOpen: boolean) => {
    setMobileMenuOpen(nextOpen);
    if (!nextOpen) {
      setOpenAccordion(null);
    }
  };

  const handleAnchorJump = (id: string) => {
    handleMobileMenuChange(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  const handleCategorySelect = (category: CategoryFilterValue) => {
    setSelectedCategory(category);
    handleAnchorJump("katalog");
  };

  const toggleAccordion = (panel: "menu" | "lokasi") => {
    setOpenAccordion((prev) => (prev === panel ? null : panel));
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

      {/* Milk Bar-Style Mobile Left Drawer (~90% width, pure white canvas, bold uppercase links,
          visual 3-col MENU KUE accordion, LOKASI TOKO & Google Maps accordion, short divider & clean secondary links) */}
      <Sheet open={mobileMenuOpen} onOpenChange={handleMobileMenuChange}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-[90vw] max-w-[345px] border-r-0 bg-white p-0 shadow-2xl"
        >
          <SheetTitle className="sr-only">
            Menu Navigasi Jenju Bakery
          </SheetTitle>
          <SheetDescription className="sr-only">
            Daftar kategori kue, lokasi toko Taman Poris Gaga, dan bantuan pesan
            Jenju Bakery.
          </SheetDescription>

          {/* Top-Right Minimalist Close Button (Exact Milk Bar Placement) */}
          <div className="flex justify-end px-4 pt-3.5 pb-1">
            <SheetClose
              aria-label="Tutup menu navigasi"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <X className="h-5 w-5 stroke-[2]" aria-hidden="true" />
            </SheetClose>
          </div>

          {/* Scrollable Pure White Milk Bar Menu List */}
          <nav
            aria-label="Menu navigasi mobile"
            className="flex-1 overflow-y-auto px-5 pb-10"
          >
            <ul className="space-y-1">
              {/* 1. MENU KUE + Accordion Chevron (Milk Bar DESSERTS 3-col visual grid!) */}
              <li>
                <button
                  type="button"
                  aria-expanded={openAccordion === "menu"}
                  onClick={() => toggleAccordion("menu")}
                  className="flex h-[50px] w-full cursor-pointer items-center justify-between text-left font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Menu Kue</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-5 w-5 stroke-[2] text-forest transition-transform duration-200",
                      openAccordion === "menu" && "rotate-180"
                    )}
                  />
                </button>

                {openAccordion === "menu" ? (
                  <div className="pt-2 pb-5">
                    <div className="grid grid-cols-3 gap-x-3 gap-y-4">
                      {MENU_VISUAL_GRID.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleCategorySelect(item.id)}
                          className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange rounded-xl"
                        >
                          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-cream">
                            <Image
                              src={item.image}
                              alt={item.label}
                              fill
                              sizes="96px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <span
                            className={cn(
                              "mt-2 text-xs leading-tight font-bold",
                              item.accent
                                ? "text-bakery-orange"
                                : "text-forest group-hover:text-bakery-orange"
                            )}
                          >
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Centered Pill CTA Button (Milk Bar "Shop all Desserts") */}
                    <div className="mt-5 flex justify-center">
                      <button
                        type="button"
                        onClick={() => handleCategorySelect("all")}
                        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-bakery-orange px-6 font-display text-xs font-extrabold tracking-wider text-white uppercase shadow-xs transition-colors hover:bg-bakery-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                      >
                        Lihat Semua 28 Menu
                      </button>
                    </div>
                  </div>
                ) : null}
              </li>

              {/* 2. FAVORIT KELUARGA */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("terlaris")}
                  className="flex h-[50px] w-full cursor-pointer items-center text-left font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  Favorit Keluarga
                </button>
              </li>

              {/* 3. MOMEN & ACARA */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("acara")}
                  className="flex h-[50px] w-full cursor-pointer items-center text-left font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  Momen &amp; Acara
                </button>
              </li>

              {/* 4. HAMPERS */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("hampers")}
                  className="flex h-[50px] w-full cursor-pointer items-center text-left font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  Hampers
                </button>
              </li>

              {/* 5. LOKASI TOKO + Accordion Chevron (Milk Bar BAKERIES style with Google Maps link!) */}
              <li>
                <button
                  type="button"
                  aria-expanded={openAccordion === "lokasi"}
                  onClick={() => toggleAccordion("lokasi")}
                  className="flex h-[50px] w-full cursor-pointer items-center justify-between text-left font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Lokasi Toko</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-5 w-5 stroke-[2] text-forest transition-transform duration-200",
                      openAccordion === "lokasi" && "rotate-180"
                    )}
                  />
                </button>

                {openAccordion === "lokasi" ? (
                  <div className="space-y-4 pt-1 pb-5 text-sm">
                    <div>
                      <p className="border-b border-forest/15 pb-2 font-bold text-forest">
                        Toko &amp; Dapur Poris Gaga
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        <li className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                          {BAKERY_INFO.address.full}
                        </li>
                        <li>
                          <a
                            href={BAKERY_INFO.address.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handleMobileMenuChange(false)}
                            className="inline-block font-bold text-bakery-orange hover:underline"
                          >
                            Buka Lokasi di Google Maps &rarr;
                          </a>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => handleAnchorJump("lokasi")}
                            className="cursor-pointer font-semibold text-forest hover:text-bakery-orange"
                          >
                            Detail Alamat &amp; Kanal Resmi
                          </button>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="border-b border-forest/15 pb-2 font-bold text-forest">
                        Jam Buka &amp; Pengiriman
                      </p>
                      <ul className="mt-2.5 space-y-2 text-[13px] font-medium text-forest/85">
                        <li>
                          {BAKERY_INFO.operatingHours.weekdayLabel}:{" "}
                          {BAKERY_INFO.operatingHours.weekdayHours}
                        </li>
                        <li>
                          {BAKERY_INFO.operatingHours.holidayLabel}:{" "}
                          {BAKERY_INFO.operatingHours.holidayHours}
                        </li>
                        <li className="font-bold text-bakery-orange">
                          Ambil di Toko &amp; Kurir Instan Setiap Hari
                        </li>
                      </ul>
                    </div>
                  </div>
                ) : null}
              </li>

              {/* 6. CERITA KAMI */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("tentang-kami")}
                  className="flex h-[50px] w-full cursor-pointer items-center text-left font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  Cerita Kami
                </button>
              </li>

              {/* 7. PESAN CEPAT WHATSAPP (Like Milk Bar's "ORDER ASAP DELIVERY") */}
              <li>
                <a
                  href={waInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleMobileMenuChange(false)}
                  className="flex h-[50px] w-full items-center font-display text-[17px] font-black tracking-tight text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  Pesan Cepat WhatsApp
                </a>
              </li>
            </ul>

            {/* Signature Milk Bar Short Left-Aligned Horizontal Divider (56px) */}
            <div
              aria-hidden="true"
              className="my-6 h-[2px] w-14 bg-forest/20"
            />

            {/* Clean Regular-Case Secondary Links (Like Milk Bar Contact Us / FAQ / Log In) */}
            <ul className="space-y-1">
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("cara-pesan")}
                  className="flex h-11 w-full cursor-pointer items-center text-left text-[15px] font-semibold text-forest/80 transition-colors hover:text-bakery-orange"
                >
                  Cara Pesan
                </button>
              </li>
              <li>
                <a
                  href={BAKERY_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleMobileMenuChange(false)}
                  className="flex h-11 w-full items-center text-[15px] font-semibold text-forest/80 transition-colors hover:text-bakery-orange"
                >
                  Petunjuk Google Maps
                </a>
              </li>
              <li>
                <a
                  href={waInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleMobileMenuChange(false)}
                  className="flex h-11 w-full items-center text-[15px] font-semibold text-forest/80 transition-colors hover:text-bakery-orange"
                >
                  Hubungi Admin
                </a>
              </li>
              {IS_DEMO_MODE ? (
                <li>
                  <Link
                    href="/demo-owner"
                    onClick={() => handleMobileMenuChange(false)}
                    className="flex h-11 w-full items-center text-[15px] font-semibold text-forest/80 transition-colors hover:text-bakery-orange"
                  >
                    Buka Mode Owner
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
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
