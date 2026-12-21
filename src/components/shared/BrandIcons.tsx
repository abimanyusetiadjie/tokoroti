import * as React from "react";

export interface BrandIconProps {
  className?: string;
}

/**
 * Official Instagram camera emblem (clean crisp vector).
 */
export function InstagramBrandIcon({ className }: BrandIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5.5" ry="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Official Linktree starburst/tree emblem for linktr.ee/JenjuBakery.
 */
export function LinktreeBrandIcon({ className }: BrandIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M13.52 9.48 18.08 4.8l1.94 2-4.7 4.55h6.43v2.75h-6.46l4.73 4.62-1.94 1.98-6.08-6.11-6.08 6.11-1.94-1.98 4.73-4.62H2.25v-2.75h6.43L3.98 6.8l1.94-2 4.56 4.68V2.5h3.04v6.98Zm-3.04 7.72h3.04V22h-3.04v-4.8Z" />
    </svg>
  );
}

/**
 * Compact Shopee brand badge (signature #EE4D2D shopping bag with "S").
 */
export function ShopeeBrandIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="6" fill="#EE4D2D" />
      <path
        d="M8.7 8.4a3.3 3.3 0 0 1 6.6 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="5.5"
        y="8.4"
        width="13"
        height="11.2"
        rx="2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <path
        d="M14.1 11.9c-.4-.4-1.1-.6-1.9-.6-1.1 0-1.9.5-1.9 1.3 0 .8.6 1.1 1.9 1.4 1.4.3 2.1.8 2.1 1.7 0 1-.9 1.7-2.3 1.7-.9 0-1.7-.3-2.2-.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Compact Tokopedia brand badge (signature #03AC0E shopping bag emblem).
 */
export function TokopediaBrandIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="6" fill="#03AC0E" />
      <path
        d="M8.8 8.2a3.2 3.2 0 0 1 6.4 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M5.6 8.3h12.8l-.9 10.6a1.5 1.5 0 0 1-1.5 1.4H8a1.5 1.5 0 0 1-1.5-1.4L5.6 8.3Z"
        fill="#FFFFFF"
      />
      <circle cx="9.6" cy="13.5" r="1.4" fill="#03AC0E" />
      <circle cx="14.4" cy="13.5" r="1.4" fill="#03AC0E" />
      <path
        d="M11 16.1c.6.6 1.4.6 2 0"
        fill="none"
        stroke="#03AC0E"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Compact GoFood (Gojek) brand badge (signature #00AA13 emblem).
 */
export function GoFoodBrandIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="6" fill="#00AA13" />
      <path
        d="M12 5.2a6.8 6.8 0 1 0 5.6 10.65"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Compact GrabFood (Grab) brand badge (signature #00B14F emblem).
 */
export function GrabFoodBrandIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="6" fill="#00B14F" />
      <path
        d="M16.8 9.2A5.6 5.6 0 1 0 17.5 12h-5.1"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Compact ShopeeFood brand badge (signature #EE4D2D cutlery badge).
 */
export function ShopeeFoodBrandIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="6" fill="#EE4D2D" />
      <path
        d="M8.5 6.2v4.6a2 2 0 0 0 2 2m0-6.6v11.6M10.5 6.2v4.6m4.5-4.6c1.1 0 2 1.2 2 3.1 0 1.4-.6 2.5-1.5 2.8v5.7"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
