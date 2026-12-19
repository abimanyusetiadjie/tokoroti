import { cn } from "@/lib/utils";
import type { ProductPlaceholderIcon, ProductPlaceholderStyle } from "@/types";

export interface ProductVisualProps {
  name: string;
  categoryLabel: string;
  placeholder: ProductPlaceholderStyle;
  imageSrc?: string;
  hasLocalImage?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function BakeryMotifSvg({
  icon,
  accent,
  size,
}: {
  icon: ProductPlaceholderIcon;
  accent: string;
  size: "sm" | "md" | "lg";
}) {
  const dimClass =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
        ? "h-24 w-24 sm:h-28 sm:w-28"
        : "h-16 w-16 sm:h-20 sm:w-20";

  switch (icon) {
    case "cake":
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={dimClass}
        >
          {/* Golden honeycomb Bika Ambon motif */}
          <rect
            x="14"
            y="26"
            width="52"
            height="34"
            rx="8"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="2.2"
          />
          <path
            d="M14 37H66"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="26" cy="46" r="2.2" fill={accent} fillOpacity="0.55" />
          <circle cx="35" cy="51" r="2.2" fill={accent} fillOpacity="0.55" />
          <circle cx="45" cy="46" r="2.2" fill={accent} fillOpacity="0.55" />
          <circle cx="54" cy="51" r="2.2" fill={accent} fillOpacity="0.55" />
          <circle cx="40" cy="43" r="1.8" fill={accent} fillOpacity="0.45" />
          <path
            d="M32 20C32 17 34 15 36 15M40 19C40 15.5 42.5 13 45 13M48 20C48 17.5 49.5 16 51.5 16"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        </svg>
      );

    case "loaf":
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={dimClass}
        >
          {/* Classic Bundt / Bolu Marmer motif */}
          <ellipse
            cx="40"
            cy="49"
            rx="27"
            ry="15"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="2.2"
          />
          <path
            d="M18 46C18 33 27 25 40 25C53 25 62 33 62 46"
            fill={accent}
            fillOpacity="0.1"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <ellipse
            cx="40"
            cy="35"
            rx="7"
            ry="3.5"
            stroke={accent}
            strokeWidth="2"
          />
          <path
            d="M28 31C26 37 26 43 27 48M52 31C54 37 54 43 53 48M40 39V49"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
        </svg>
      );

    case "brownie":
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={dimClass}
        >
          {/* Layered Brownies & Lapis motif */}
          <rect
            x="16"
            y="24"
            width="48"
            height="36"
            rx="6"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="2.2"
          />
          <path
            d="M16 36H64M16 48H64"
            stroke={accent}
            strokeWidth="2"
            strokeOpacity="0.7"
          />
          <path
            d="M32 24V60M48 24V60"
            stroke={accent}
            strokeWidth="1.6"
            strokeDasharray="3 3"
            strokeOpacity="0.45"
          />
          <ellipse
            cx="24"
            cy="30"
            rx="3.5"
            ry="1.8"
            transform="rotate(-15 24 30)"
            fill={accent}
            fillOpacity="0.55"
          />
          <ellipse
            cx="40"
            cy="30"
            rx="3.5"
            ry="1.8"
            transform="rotate(12 40 30)"
            fill={accent}
            fillOpacity="0.55"
          />
          <ellipse
            cx="56"
            cy="30"
            rx="3.5"
            ry="1.8"
            transform="rotate(-10 56 30)"
            fill={accent}
            fillOpacity="0.55"
          />
        </svg>
      );

    case "bread":
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={dimClass}
        >
          {/* Artisanal pastry rolls / soft bread motif */}
          <path
            d="M16 47C16 33 25 24 40 24C55 24 64 33 64 47C64 53 59 57 52 57H28C21 57 16 53 16 47Z"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="2.2"
          />
          <path
            d="M28 31L33 41M40 29L44 41M52 31L55 40"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
          <path
            d="M21 50H59"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.5"
          />
        </svg>
      );

    case "gift":
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={dimClass}
        >
          {/* Festive Hampers gift box with ribbon */}
          <rect
            x="18"
            y="32"
            width="44"
            height="30"
            rx="5"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="2.2"
          />
          <rect
            x="15"
            y="24"
            width="50"
            height="9"
            rx="3"
            fill={accent}
            fillOpacity="0.2"
            stroke={accent}
            strokeWidth="2.2"
          />
          <path d="M40 24V62" stroke={accent} strokeWidth="2.2" />
          <path
            d="M40 24C35 16 26 16 27 22C28 24 35 24 40 24ZM40 24C45 16 54 16 53 22C52 24 45 24 40 24Z"
            stroke={accent}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ProductVisual({
  name,
  categoryLabel,
  placeholder,
  imageSrc,
  hasLocalImage = false,
  size = "md",
  className,
}: ProductVisualProps) {
  if (hasLocalImage && imageSrc) {
    return (
      <div
        className={cn(
          "relative h-full w-full overflow-hidden bg-[var(--bg-placeholder)]",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${name} — ${categoryLabel} Jenju Bakery`}
      style={{
        backgroundImage: `linear-gradient(145deg, ${placeholder.from} 0%, ${placeholder.to} 100%)`,
      }}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center select-none",
        className
      )}
    >
      {/* Subtle warm editorial corner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-lg border border-white/45"
      />

      {/* Soft warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-white/30 blur-xl"
      />

      <div className="relative z-10 flex flex-col items-center justify-center gap-2 pb-4 sm:pb-2">
        <div className="flex items-center justify-center rounded-2xl bg-white/55 p-2.5 shadow-2xs ring-1 ring-white/70 backdrop-blur-[2px] sm:p-3">
          <BakeryMotifSvg
            icon={placeholder.icon}
            accent={placeholder.accent}
            size={size}
          />
        </div>

        {size !== "sm" ? (
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {categoryLabel}
            </span>
            <span className="hidden font-display text-[11px] font-semibold text-[var(--text-primary)]/70 sm:inline">
              Jenju Bakery · Est. 2015
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
