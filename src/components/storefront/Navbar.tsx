"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, getActiveWhatsAppTarget } from "@/lib/whatsapp";
import { useJenjuStore, useStoreReady } from "@/store/useJenjuStore";
import { InstagramBrandIcon } from "@/components/shared/BrandIcons";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import type { CategoryFilterValue } from "@/components/storefront/CategoryTabs";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

const DynamicProductSearchDialog = dynamic(
  () =>
    import("@/components/storefront/ProductSearchDialog").then(
      (mod) => mod.ProductSearchDialog
    ),
  { ssr: false }
);

const LEFT_NAV_LINKS = [
  { href: "#terlaris", label: "Favorit" },
  { href: "#acara", label: "Momen" },
  { href: "#katalog", label: "Menu Kue" },
] as const;

const RIGHT_NAV_LINKS = [
  { href: "#ulasan", label: "Ulasan" },
  { href: "#komunitas", label: "Komunitas" },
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
  const [hasOpenedSearch, setHasOpenedSearch] = React.useState(false);
  const [openAccordion, setOpenAccordion] = React.useState<
    "menu" | "lokasi" | null
  >(null);

  const handleOpenSearch = () => {
    setHasOpenedSearch(true);
    setSearchOpen(true);
  };

  const totalItems = isStoreReady
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const waTarget = getActiveWhatsAppTarget();
  const waDirectUrl = buildWhatsAppUrl(
    `Halo ${BAKERY_INFO.brandName}! Saya ingin bertanya mengenai menu kue dan pemesanan hari ini.`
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
      <header className="sticky top-0 z-40 w-full border-b border-forest/12 bg-white/98 backdrop-blur-md">
        {/* Clean Single-Row Header:
            Mobile: Hamburger only (left) | Prominent Centered Logo | Search + Cart (right)
            Desktop: 3 Links (left) | Prominent Centered Logo | 3 Links + Search + Cart (right) */}
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-2.5 sm:h-[78px] sm:px-6 lg:h-[84px] lg:px-8">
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
              className="hidden items-center gap-4 lg:flex xl:gap-6"
            >
              {LEFT_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-display text-xs font-extrabold tracking-widest whitespace-nowrap text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Prominent Authentic Jenju Bakery Logo */}
          <div className="flex justify-center">
            <Link
              href="/"
              aria-label="Jenju Bakery — Kembali ke Beranda"
              className="inline-flex items-center justify-center rounded-lg px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={166}
                height={140}
                sizes="(max-width: 640px) 64px, 84px"
                priority
                fetchPriority="high"
                quality={85}
                className="h-[52px] w-auto object-contain sm:h-[64px] lg:h-[70px]"
              />
            </Link>
          </div>

          {/* Right: Live Search Button + Cart Button */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-2 lg:gap-4">
            <nav
              aria-label="Navigasi informasi toko"
              className="hidden items-center gap-4 lg:flex xl:gap-6"
            >
              {RIGHT_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-display text-xs font-extrabold tracking-widest whitespace-nowrap text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-0.5 sm:gap-1.5">
              <button
                type="button"
                onClick={handleOpenSearch}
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

      {/* Clean, Structured Mobile Left Drawer: Brand Header + Organized Section Links + Direct WhatsApp CTA Footer */}
      <Sheet open={mobileMenuOpen} onOpenChange={handleMobileMenuChange}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="flex w-[88vw] max-w-[340px] flex-col border-r-0 bg-white p-0 shadow-2xl"
        >
          <SheetTitle className="sr-only">
            Menu Navigasi Jenju Bakery
          </SheetTitle>
          <SheetDescription className="sr-only">
            Daftar kategori kue, lokasi toko Taman Poris Gaga, dan bantuan pesan
            Jenju Bakery.
          </SheetDescription>

          {/* Clean Drawer Header: Jenju Logo + Close Button */}
          <div className="flex items-center justify-between border-b border-forest/10 px-5 py-3">
            <Link
              href="/"
              onClick={() => handleMobileMenuChange(false)}
              aria-label="Jenju Bakery — Beranda"
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={120}
                height={101}
                sizes="60px"
                quality={85}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <SheetClose
              aria-label="Tutup menu navigasi"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-cream/70 text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
            >
              <X className="h-5 w-5 stroke-[2]" aria-hidden="true" />
            </SheetClose>
          </div>

          {/* Scrollable Organized Primary Menu */}
          <nav
            aria-label="Menu navigasi mobile"
            className="flex-1 overflow-y-auto px-5 py-2"
          >
            <ul className="divide-y divide-forest/8">
              {/* 1. MENU KUE + Accordion (3x2 Visual Category Grid) */}
              <li>
                <button
                  type="button"
                  aria-expanded={openAccordion === "menu"}
                  onClick={() => toggleAccordion("menu")}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between py-2.5 text-left font-display text-[15px] font-black tracking-wide text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Menu Kue</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-4.5 w-4.5 stroke-[2.2] text-forest/70 transition-transform duration-200",
                      openAccordion === "menu" && "rotate-180 text-bakery-orange"
                    )}
                  />
                </button>

                {openAccordion === "menu" ? (
                  <div className="pt-1 pb-4">
                    <div className="grid grid-cols-3 gap-x-2.5 gap-y-3.5">
                      {MENU_VISUAL_GRID.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleCategorySelect(item.id)}
                          className="group flex cursor-pointer flex-col items-center rounded-xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                        >
                          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-cream ring-1 ring-forest/8">
                            <Image
                              src={item.image}
                              alt={item.label}
                              fill
                              sizes="92px"
                              quality={75}
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <span
                            className={cn(
                              "mt-1.5 text-[11px] leading-tight font-bold",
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

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => handleCategorySelect("all")}
                        className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-full bg-bakery-orange px-5 font-display text-xs font-extrabold tracking-wider text-white uppercase shadow-xs transition-colors hover:bg-bakery-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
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
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between py-2.5 text-left font-display text-[15px] font-black tracking-wide text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Favorit Keluarga</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 text-forest/35"
                  />
                </button>
              </li>

              {/* 3. MOMEN & ACARA */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("acara")}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between py-2.5 text-left font-display text-[15px] font-black tracking-wide text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Momen &amp; Acara</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 text-forest/35"
                  />
                </button>
              </li>

              {/* 4. ULASAN PELANGGAN */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("ulasan")}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between py-2.5 text-left font-display text-[15px] font-black tracking-wide text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Ulasan Pelanggan</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 text-forest/35"
                  />
                </button>
              </li>

              {/* 5. KOMUNITAS & MARKETPLACE */}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorJump("komunitas")}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between py-2.5 text-left font-display text-[15px] font-black tracking-wide text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Komunitas &amp; Sosmed</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 text-forest/35"
                  />
                </button>
              </li>

              {/* 6. LOKASI & JAM BUKA + Accordion */}
              <li>
                <button
                  type="button"
                  aria-expanded={openAccordion === "lokasi"}
                  onClick={() => toggleAccordion("lokasi")}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between py-2.5 text-left font-display text-[15px] font-black tracking-wide text-forest uppercase transition-colors hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <span>Lokasi &amp; Jam Buka</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-4.5 w-4.5 stroke-[2.2] text-forest/70 transition-transform duration-200",
                      openAccordion === "lokasi" &&
                        "rotate-180 text-bakery-orange"
                    )}
                  />
                </button>

                {openAccordion === "lokasi" ? (
                  <div className="mb-3 space-y-3 rounded-xl bg-cream/60 p-3.5 text-xs">
                    <div>
                      <p className="font-bold text-forest">
                        Toko &amp; Dapur Poris Gaga
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                        {BAKERY_INFO.address.full}
                      </p>
                    </div>

                    <div className="space-y-1 border-t border-forest/10 pt-2.5 text-forest/85">
                      <p>
                        <span className="font-semibold">
                          {BAKERY_INFO.operatingHours.weekdayLabel}:
                        </span>{" "}
                        {BAKERY_INFO.operatingHours.weekdayHours}
                      </p>
                      <p>
                        <span className="font-semibold">
                          {BAKERY_INFO.operatingHours.holidayLabel}:
                        </span>{" "}
                        {BAKERY_INFO.operatingHours.holidayHours}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-0.5">
                      <a
                        href={BAKERY_INFO.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleMobileMenuChange(false)}
                        className="inline-flex items-center gap-1 font-bold text-bakery-orange hover:underline"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Buka Google Maps</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleAnchorJump("lokasi")}
                        className="cursor-pointer font-semibold text-forest hover:text-bakery-orange"
                      >
                        Detail Alamat &rarr;
                      </button>
                    </div>
                  </div>
                ) : null}
              </li>
            </ul>
          </nav>

          {/* Clean Pinned Drawer Footer: Direct WhatsApp Button + Compact Utility Links */}
          <div className="border-t border-forest/10 bg-cream/45 px-5 py-4">
            <a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleMobileMenuChange(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 font-display text-xs font-extrabold tracking-wider text-white uppercase shadow-xs transition-colors hover:bg-[#1EBE5D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Chat WA · {waTarget.display}</span>
            </a>

            <div className="mt-3 flex items-center justify-between gap-2 text-xs font-semibold text-forest/75">
              <a
                href={BAKERY_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleMobileMenuChange(false)}
                className="inline-flex items-center gap-1 py-1 transition-colors hover:text-bakery-orange"
              >
                <MapPin className="h-3.5 w-3.5 text-bakery-orange" aria-hidden="true" />
                <span>Google Maps</span>
              </a>

              <a
                href={BAKERY_INFO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleMobileMenuChange(false)}
                className="inline-flex items-center gap-1.5 py-1 text-forest/75 transition-colors hover:text-bakery-orange"
              >
                <InstagramBrandIcon className="h-3.5 w-3.5 text-bakery-orange" />
                <span>{BAKERY_INFO.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Instant Live Search Modal (code-split & loaded on first search click) */}
      {hasOpenedSearch ? (
        <DynamicProductSearchDialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          availableImageMap={availableImageMap}
        />
      ) : null}
    </>
  );
}
