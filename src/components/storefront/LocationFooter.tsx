import Image from "next/image";
import { Clock, MapPin, Navigation } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppUrl, getActiveWhatsAppTarget } from "@/lib/whatsapp";
import {
  GoFoodBrandIcon,
  GrabFoodBrandIcon,
  InstagramBrandIcon,
  LinktreeBrandIcon,
  ShopeeBrandIcon,
  ShopeeFoodBrandIcon,
  TokopediaBrandIcon,
} from "@/components/shared/BrandIcons";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const MENU_LINKS = [
  { href: "#terlaris", label: "Favorit Keluarga" },
  { href: "#acara", label: "Momen & Acara" },
  { href: "#katalog", label: `Menu Kue (${PRODUCTS.length} Pilihan)` },
  { href: "#ulasan", label: "Ulasan Pelanggan" },
] as const;

const MARKETPLACE_CHANNELS = [
  {
    name: "Shopee",
    href: BAKERY_INFO.marketplaceLinks.shopeeUrl,
    Icon: ShopeeBrandIcon,
  },
  {
    name: "Tokopedia",
    href: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
    Icon: TokopediaBrandIcon,
  },
  {
    name: "GoFood",
    href: BAKERY_INFO.marketplaceLinks.gofoodUrl,
    Icon: GoFoodBrandIcon,
  },
  {
    name: "GrabFood",
    href: BAKERY_INFO.marketplaceLinks.grabfoodUrl,
    Icon: GrabFoodBrandIcon,
  },
  {
    name: "ShopeeFood",
    href: BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
    Icon: ShopeeFoodBrandIcon,
  },
] as const;

/**
 * Airy, warm bakery footer in Deep Roasted Espresso (#1E1510) + Warm Cream (#FFF1E0) + Bakery Orange (#EA580C):
 * - Zero internal/demo owner menus — 100% clean customer-facing storefront footer.
 * - Authentic brand icons for Jenju Bakery's verified social accounts (Instagram, WhatsApp, Linktree).
 * - Compact single-strip online marketplace & delivery links (Shopee, Tokopedia, GoFood, GrabFood, ShopeeFood)
 *   so mobile & desktop remain uncluttered and spacious.
 */
export function LocationFooter() {
  const waTarget = getActiveWhatsAppTarget();
  const waUrl = buildWhatsAppUrl(
    `Halo ${BAKERY_INFO.brandName}, saya ingin bertanya tentang menu kue dan pemesanan.`
  );

  return (
    <footer
      id="lokasi"
      aria-labelledby="footer-location-heading"
      className="scroll-mt-24 border-t-[3px] border-bakery-orange bg-[#1E1510] text-[#F5EAE0]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-11 pb-28 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8">
        {/* Top Row: Jenju Bakery Logo + Authentic Verified Social Media Icons */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-7">
          <div className="flex items-center gap-3.5">
            <div className="inline-flex rounded-xl bg-white px-3 py-1.5 shadow-sm">
              <Image
                src="/images/logo-jenju.webp"
                alt="Jenju Bakery"
                width={120}
                height={101}
                sizes="60px"
                quality={85}
                className="h-11 w-auto object-contain sm:h-12"
              />
            </div>
            <div>
              <h2
                id="footer-location-heading"
                className="font-display text-base font-black tracking-wide text-cream uppercase sm:text-lg"
              >
                {BAKERY_INFO.brandName}
              </h2>
              <p className="text-xs text-[#CBB8A6]">
                Dapur Kue Rumahan Keluarga &middot; Sejak {BAKERY_INFO.foundedYear}
              </p>
            </div>
          </div>

          {/* Authentic Social Icons: Instagram (@jenjubakery), WhatsApp (0822-1367-6768), Linktree Resmi */}
          <div className="flex items-center gap-2.5">
            <a
              href={BAKERY_INFO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BAKERY_INFO.contact.instagramHandle}`}
              title={`Instagram ${BAKERY_INFO.contact.instagramHandle}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-cream transition-all hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white"
            >
              <InstagramBrandIcon className="h-[19px] w-[19px]" />
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp Jenju Bakery ${waTarget.display}`}
              title={`WhatsApp ${waTarget.display}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-cream transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <a
              href={BAKERY_INFO.contact.linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Linktree Resmi Jenju Bakery"
              title="linktr.ee/JenjuBakery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-cream transition-all hover:border-[#43E660] hover:bg-[#43E660] hover:text-[#1E1510]"
            >
              <LinktreeBrandIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        {/* Main Content: Symmetrical 2-Column Nav + Store Info */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:gap-8">
            <div>
              <h3 className="font-display text-xs font-black tracking-widest text-cream uppercase">
                Menu Kami
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#E2D2C3]">
                {MENU_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-orange-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-black tracking-widest text-cream uppercase">
                Informasi
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#E2D2C3]">
                <li>
                  <a
                    href="#komunitas"
                    className="transition-colors hover:text-orange-400"
                  >
                    Komunitas &amp; Sosmed
                  </a>
                </li>
                <li>
                  <a
                    href={BAKERY_INFO.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-orange-400"
                  >
                    Google Maps
                  </a>
                </li>
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-orange-400"
                  >
                    Chat WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={BAKERY_INFO.contact.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-orange-400"
                  >
                    Linktree Resmi
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Store Location & Operating Hours */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
            <div>
              <h3 className="flex items-center gap-2 font-display text-xs font-black tracking-widest text-cream uppercase">
                <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                <span>Alamat Toko</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E2D2C3]">
                <strong className="font-bold text-white">
                  {BAKERY_INFO.address.street}
                </strong>
                <br />
                {BAKERY_INFO.address.area}, {BAKERY_INFO.address.city}
              </p>

              <a
                href={BAKERY_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-bakery-orange px-4 py-2 font-display text-[11px] font-black tracking-widest text-white uppercase transition-colors hover:bg-bakery-orange-hover"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Buka Google Maps</span>
              </a>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-display text-xs font-black tracking-widest text-cream uppercase">
                <Clock className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                <span>Jam Buka &amp; Pengiriman</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#E2D2C3]">
                <li className="flex items-center justify-between gap-2">
                  <span>{BAKERY_INFO.operatingHours.weekdayLabel}</span>
                  <span className="price-idr tabular-nums font-bold text-white">
                    {BAKERY_INFO.operatingHours.weekdayHours}
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>{BAKERY_INFO.operatingHours.holidayLabel}</span>
                  <span className="price-idr tabular-nums font-bold text-white">
                    {BAKERY_INFO.operatingHours.holidayHours}
                  </span>
                </li>
              </ul>
              <p className="mt-2.5 text-xs leading-relaxed text-[#B9A491]">
                Kurir Instan &amp; Sameday tersedia setiap hari termasuk Minggu.
                Pengiriman Reguler Senin–Sabtu.
              </p>
            </div>
          </div>
        </div>

        {/* Sleek Compact Online Marketplace & Food Delivery Row (Shopee, Tokopedia, GoFood, GrabFood, ShopeeFood) */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-[11px] font-extrabold tracking-widest text-[#CBB8A6] uppercase">
            Pesan Juga di
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {MARKETPLACE_CHANNELS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] py-1 pr-3 pl-1.5 text-xs font-bold text-[#F5EAE0] transition-colors hover:border-white/30 hover:bg-white/12 hover:text-white"
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Minimal Legal Bar */}
        <div className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#B9A491]">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {BAKERY_INFO.brandName} (dulu{" "}
              {BAKERY_INFO.formerName})
            </span>
            <span aria-hidden="true">|</span>
            <span>Taman Poris Gaga, Tangerang</span>
            <span aria-hidden="true">|</span>
            <span>100% Halal &amp; Tanpa Pengawet</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
