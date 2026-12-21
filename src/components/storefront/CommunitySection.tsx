import Image from "next/image";
import { ArrowUpRight, BadgeCheck, ExternalLink } from "lucide-react";

import { BAKERY_INFO } from "@/data/bakery-info";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  GoFoodBrandIcon,
  GrabFoodBrandIcon,
  InstagramBrandIcon,
  ShopeeBrandIcon,
  ShopeeFoodBrandIcon,
  TokopediaBrandIcon,
} from "@/components/shared/BrandIcons";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const COMMUNITY_GALLERY = [
  {
    id: "g-bika",
    src: "/images/products/bika-sedang.webp",
    alt: "Bika Ambon Medan hangat bersarang lembut dari Jenju Bakery",
    label: "Bika Ambon Medan",
  },
  {
    id: "g-karamel",
    src: "/images/products/bolu-karamel.webp",
    alt: "Bolu Karamel Sarang Semut lembut khas dapur Jenju Bakery",
    label: "Bolu Karamel",
  },
  {
    id: "g-marmer",
    src: "/images/products/bolu-marmer.webp",
    alt: "Bolu Marmer panggang lembut resep 2015",
    label: "Bolu Marmer",
  },
  {
    id: "g-brownies",
    src: "/images/products/brownies-almond.webp",
    alt: "Brownies Panggang Almond cokelat pekat",
    label: "Brownies Almond",
  },
  {
    id: "g-hampers",
    src: "/images/products/hampers-natal.webp",
    alt: "Paket Hampers kue rumahan Jenju Bakery",
    label: "Hampers Keluarga",
  },
  {
    id: "g-nastar",
    src: "/images/products/kue-nastar.webp",
    alt: "Kue kering Nastar Wijsman keemasan",
    label: "Nastar Wijsman",
  },
] as const;

const MARKETPLACE_BADGES = [
  {
    name: "Shopee",
    meta: "Toko Resmi",
    href: BAKERY_INFO.marketplaceLinks.shopeeUrl,
    Icon: ShopeeBrandIcon,
  },
  {
    name: "Tokopedia",
    meta: "5.0★ · 5.161+ terjual",
    href: BAKERY_INFO.marketplaceLinks.tokopediaUrl,
    Icon: TokopediaBrandIcon,
  },
  {
    name: "GoFood",
    meta: "5.0★ · Gojek",
    href: BAKERY_INFO.marketplaceLinks.gofoodUrl,
    Icon: GoFoodBrandIcon,
  },
  {
    name: "GrabFood",
    meta: "Grab Tangerang",
    href: BAKERY_INFO.marketplaceLinks.grabfoodUrl,
    Icon: GrabFoodBrandIcon,
  },
  {
    name: "ShopeeFood",
    meta: "Promo Harian",
    href: BAKERY_INFO.marketplaceLinks.shopeefoodUrl,
    Icon: ShopeeFoodBrandIcon,
  },
] as const;

/**
 * Milk Bar-inspired "OUR COMMUNITY" social section placed directly above the footer:
 * Houses @jenjubakery Instagram showcase, 3-col photo gallery, and official marketplace channels
 * so the footer below remains clean, spacious, and airy on mobile & desktop.
 */
export function CommunitySection() {
  const waUrl = buildWhatsAppUrl(
    `Halo ${BAKERY_INFO.brandName}! Saya ingin bertanya mengenai menu kue harian hari ini.`,
    BAKERY_INFO.contact.publicWhatsAppNumber
  );

  return (
    <section
      id="komunitas"
      aria-labelledby="community-heading"
      className="scroll-mt-24 w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Milk Bar "OUR COMMUNITY" Heading */}
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="community-heading"
            className="font-display text-[26px] leading-[1.08] font-black tracking-tight text-forest uppercase sm:text-4xl"
          >
            Komunitas Kami
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Ikuti kabar kue baru matang, inspirasi hantaran, dan promo terbaru
            langsung dari dapur {BAKERY_INFO.brandName}.
          </p>
        </div>

        {/* Milk Bar Desktop Split (Featured Lifestyle + Shoppable Tag | IG Profile + 3x2 Grid)
            Mobile: Clean IG Profile Card + 3-col Square Grid (matching Milk Bar mobile!) */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Desktop Left: Featured Lifestyle Photo + Floating Product Tag */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-cream shadow-sm">
              <Image
                src="/images/products/bika-besar.webp"
                alt="Bika Ambon Medan Besar hangat dari Jenju Bakery"
                fill
                quality={80}
                sizes="(max-width: 1024px) 0px, 40vw"
                className="object-cover"
              />

              {/* Floating Shoppable Product Tag (like Milk Bar's 6" Birthday Cake card) */}
              <a
                href="#terlaris"
                className="group absolute right-4 bottom-4 flex items-center gap-3 rounded-xl border border-forest/10 bg-white/95 p-2.5 pr-3.5 shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-0.5"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-cream">
                  <Image
                    src="/images/products/bika-sedang.webp"
                    alt="Bika Ambon Medan Sedang"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs font-black tracking-tight text-forest uppercase">
                    Bika Ambon Sedang
                  </p>
                  <p className="price-idr tabular-nums text-xs font-bold text-bakery-orange">
                    Rp72.000 &middot; Lihat Menu
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-forest transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right (Full width on Mobile): @jenjubakery Profile Card + 3-Col Gallery */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-forest/10 bg-white p-4 shadow-2xs sm:p-6">
              {/* Instagram Profile Header (Exact Milk Bar Mobile & Desktop Pattern) */}
              <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                <a
                  href={BAKERY_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Kunjungi Instagram ${BAKERY_INFO.contact.instagramHandle}`}
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white p-2.5 ring-[2.5px] ring-bakery-orange/80 transition-transform hover:scale-[1.03] sm:h-28 sm:w-28"
                >
                  <Image
                    src="/images/logo-jenju.webp"
                    alt="Logo Jenju Bakery"
                    width={224}
                    height={189}
                    sizes="112px"
                    quality={85}
                    className="h-full w-auto object-contain"
                  />
                </a>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <a
                      href={BAKERY_INFO.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-extrabold text-forest hover:text-bakery-orange sm:text-lg"
                    >
                      {BAKERY_INFO.contact.instagramHandle}
                    </a>
                    <BadgeCheck
                      className="h-4.5 w-4.5 fill-sky-500 text-white"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    Dapur Kue Rumahan &middot; Taman Poris Gaga, Tangerang
                    <br />
                    100% Halal &amp; Tanpa Pengawet &middot; Sejak{" "}
                    {BAKERY_INFO.foundedYear}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={BAKERY_INFO.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-forest px-5 font-display text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-forest-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                    >
                      <span>Ikuti</span>
                      <InstagramBrandIcon className="h-4 w-4" />
                    </a>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-forest/20 bg-cream/60 px-3.5 text-xs font-bold text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                      <span>Chat Admin</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* 3-Column Square Social Gallery Grid */}
              <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-2.5">
                {COMMUNITY_GALLERY.map((photo) => (
                  <a
                    key={photo.id}
                    href={BAKERY_INFO.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${photo.label} di Instagram ${BAKERY_INFO.contact.instagramHandle}`}
                    className="group relative aspect-square overflow-hidden rounded-xl bg-cream"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      quality={80}
                      sizes="(max-width: 640px) 30vw, 210px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="line-clamp-1 text-[11px] font-bold text-white">
                        {photo.label}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Official Marketplace & Delivery Channels Strip (Cleanly placed here so Footer stays airy!) */}
        <div className="mt-7 rounded-2xl border border-forest/10 bg-cream/55 px-4 py-4 sm:mt-8 sm:px-6 sm:py-5">
          <div className="flex flex-col items-center justify-between gap-3.5 md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-display text-xs font-black tracking-widest text-forest uppercase">
                Tersedia Juga di Kanal Resmi
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Pesan langsung di website ini lebih hemat
                Rp5.000–Rp21.000/kotak, atau temukan kami di:
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
              {MARKETPLACE_BADGES.map(({ name, meta, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-forest/15 bg-white py-1 pr-3 pl-1.5 text-xs font-bold text-forest shadow-2xs transition-colors hover:border-bakery-orange hover:text-bakery-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange"
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{name}</span>
                  <span className="hidden text-[11px] font-medium text-[var(--text-muted)] sm:inline">
                    &middot; {meta}
                  </span>
                  <ExternalLink
                    className="h-3 w-3 shrink-0 text-bakery-orange"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
