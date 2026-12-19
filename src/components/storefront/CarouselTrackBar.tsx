"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface CarouselTrackBarProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  tone?: "orange" | "neutral";
  ariaLabelPrefix?: string;
  className?: string;
}

/**
 * Milk Bar-style horizontal scroll progress bar (`◀ ▬▬▬▬ ▶`)
 * synced live with a scrollable container's scrollLeft / scrollWidth.
 */
export function CarouselTrackBar({
  scrollRef,
  tone = "orange",
  ariaLabelPrefix = "Geser daftar",
  className,
}: CarouselTrackBarProps) {
  const [thumbLeftPct, setThumbLeftPct] = React.useState(0);
  const [thumbWidthPct, setThumbWidthPct] = React.useState(36);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      if (scrollWidth <= clientWidth + 2) {
        setThumbWidthPct(100);
        setThumbLeftPct(0);
        return;
      }
      const visibleRatio = clientWidth / scrollWidth;
      const widthPct = Math.max(18, Math.min(72, visibleRatio * 100));
      const maxScroll = scrollWidth - clientWidth;
      const scrollRatio = maxScroll > 0 ? scrollLeft / maxScroll : 0;
      const leftPct = scrollRatio * (100 - widthPct);
      setThumbWidthPct(widthPct);
      setThumbLeftPct(leftPct);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scrollRef]);

  const scrollByStep = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    const step = Math.max(220, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const isOrange = tone === "orange";

  return (
    <div
      className={cn("mt-4 flex items-center gap-2.5 px-1", className)}
      aria-label={ariaLabelPrefix}
    >
      <button
        type="button"
        onClick={() => scrollByStep("prev")}
        aria-label={`${ariaLabelPrefix} ke kiri`}
        className={cn(
          "inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange",
          isOrange ? "text-bakery-orange" : "text-forest/50"
        )}
      >
        <span aria-hidden="true" className="text-[11px] leading-none">
          &#9664;
        </span>
      </button>

      <div
        aria-hidden="true"
        className="relative h-2 flex-1 overflow-hidden rounded-full bg-forest/10"
      >
        <div
          className={cn(
            "absolute top-0 bottom-0 rounded-full transition-[left] duration-100 ease-out",
            isOrange ? "bg-bakery-orange" : "bg-forest/45"
          )}
          style={{
            width: `${thumbWidthPct}%`,
            left: `${thumbLeftPct}%`,
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => scrollByStep("next")}
        aria-label={`${ariaLabelPrefix} ke kanan`}
        className={cn(
          "inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange",
          isOrange ? "text-bakery-orange" : "text-forest/50"
        )}
      >
        <span aria-hidden="true" className="text-[11px] leading-none">
          &#9654;
        </span>
      </button>
    </div>
  );
}
