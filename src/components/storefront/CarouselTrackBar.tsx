"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface CarouselTrackBarProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  tone?: "orange" | "neutral";
  ariaLabelPrefix?: string;
  autoHideDelayMs?: number;
  className?: string;
}

type SlideDirection = "prev" | "next" | null;

/**
 * Milk Bar-style horizontal scroll progress bar (`◀ ▬▬▬▬ ▶`)
 * - Starts visible on first load as a clear swipe hint.
 * - Automatically fades out after the user finishes scrolling.
 * - Immediately reappears when scrolled again, highlighting the active slide direction.
 */
export function CarouselTrackBar({
  scrollRef,
  tone = "orange",
  ariaLabelPrefix = "Geser daftar",
  autoHideDelayMs = 1200,
  className,
}: CarouselTrackBarProps) {
  const [thumbLeftPct, setThumbLeftPct] = React.useState(0);
  const [thumbWidthPct, setThumbWidthPct] = React.useState(36);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(true);
  const [isVisible, setIsVisible] = React.useState(true);
  const [activeDirection, setActiveDirection] =
    React.useState<SlideDirection>(null);

  const lastScrollLeftRef = React.useRef(0);
  const hasInteractedRef = React.useRef(false);
  const isHoveredOrFocusedRef = React.useRef(false);
  const hideTimerRef = React.useRef<number | null>(null);
  const directionResetTimerRef = React.useRef<number | null>(null);

  const clearTimers = React.useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (directionResetTimerRef.current !== null) {
      window.clearTimeout(directionResetTimerRef.current);
      directionResetTimerRef.current = null;
    }
  }, []);

  const scheduleAutoHide = React.useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    if (!hasInteractedRef.current || isHoveredOrFocusedRef.current) {
      return;
    }

    hideTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
      directionResetTimerRef.current = window.setTimeout(() => {
        setActiveDirection(null);
      }, 450);
    }, autoHideDelayMs);
  }, [autoHideDelayMs]);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    const syncMetrics = (fromUserScroll: boolean) => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      const maxScroll = Math.max(0, scrollWidth - clientWidth);

      if (maxScroll <= 2) {
        setThumbWidthPct(100);
        setThumbLeftPct(0);
        setCanScrollPrev(false);
        setCanScrollNext(false);
        lastScrollLeftRef.current = scrollLeft;
        return;
      }

      const visibleRatio = clientWidth / scrollWidth;
      const widthPct = Math.max(18, Math.min(72, visibleRatio * 100));
      const scrollRatio = Math.max(0, Math.min(1, scrollLeft / maxScroll));
      const leftPct = scrollRatio * (100 - widthPct);

      setThumbWidthPct(widthPct);
      setThumbLeftPct(leftPct);
      setCanScrollPrev(scrollLeft > 2);
      setCanScrollNext(scrollLeft < maxScroll - 2);

      if (fromUserScroll) {
        const delta = scrollLeft - lastScrollLeftRef.current;
        if (Math.abs(delta) > 0.5) {
          hasInteractedRef.current = true;
          setActiveDirection(delta > 0 ? "next" : "prev");
          setIsVisible(true);
          if (directionResetTimerRef.current !== null) {
            window.clearTimeout(directionResetTimerRef.current);
            directionResetTimerRef.current = null;
          }
          scheduleAutoHide();
        }
      }

      lastScrollLeftRef.current = scrollLeft;
    };

    const rafId = window.requestAnimationFrame(() => {
      syncMetrics(false);
    });

    const handleScroll = () => {
      if (el.dataset.initScroll === "true") {
        syncMetrics(false);
        return;
      }
      syncMetrics(true);
    };
    const handleResize = () => syncMetrics(false);

    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      clearTimers();
    };
  }, [scrollRef, scheduleAutoHide, clearTimers]);

  const scrollByStep = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    hasInteractedRef.current = true;
    setActiveDirection(direction);
    setIsVisible(true);
    scheduleAutoHide();

    const step = Math.max(220, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handlePointerEnter = () => {
    isHoveredOrFocusedRef.current = true;
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (hasInteractedRef.current) {
      setIsVisible(true);
    }
  };

  const handlePointerLeave = () => {
    isHoveredOrFocusedRef.current = false;
    scheduleAutoHide();
  };

  const isOrange = tone === "orange";

  return (
    <div
      data-visible={isVisible ? "true" : "false"}
      data-direction={activeDirection ?? "idle"}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handlePointerEnter}
      onBlur={handlePointerLeave}
      className={cn(
        "mt-4 flex items-center gap-2.5 px-1 transition-all",
        isVisible
          ? "translate-y-0 opacity-100 duration-150 ease-out"
          : "pointer-events-none translate-y-0.5 opacity-0 duration-500 ease-out",
        className
      )}
      aria-label={ariaLabelPrefix}
    >
      <button
        type="button"
        onClick={() => scrollByStep("prev")}
        disabled={!canScrollPrev}
        aria-label={`${ariaLabelPrefix} ke kiri`}
        className={cn(
          "inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange disabled:cursor-default",
          isOrange ? "text-bakery-orange" : "text-forest/55",
          !canScrollPrev
            ? "opacity-25"
            : activeDirection === "prev"
              ? "-translate-x-0.5 scale-125 opacity-100"
              : "opacity-80 hover:opacity-100"
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="h-2.5 w-2.5 fill-current"
        >
          <polygon points="9,1.5 2.5,6 9,10.5" />
        </svg>
      </button>

      <div
        aria-hidden="true"
        className="relative h-2 flex-1 overflow-hidden rounded-full bg-forest/10"
      >
        <div
          className={cn(
            "absolute top-0 bottom-0 rounded-full transition-[left,width,background-color] duration-150 ease-out",
            isOrange ? "bg-bakery-orange" : "bg-forest/50",
            activeDirection !== null &&
              (isOrange ? "bg-bakery-orange-hover" : "bg-forest/70")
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
        disabled={!canScrollNext}
        aria-label={`${ariaLabelPrefix} ke kanan`}
        className={cn(
          "inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-orange disabled:cursor-default",
          isOrange ? "text-bakery-orange" : "text-forest/55",
          !canScrollNext
            ? "opacity-25"
            : activeDirection === "next"
              ? "translate-x-0.5 scale-125 opacity-100"
              : "opacity-80 hover:opacity-100"
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="h-2.5 w-2.5 fill-current"
        >
          <polygon points="3,1.5 9.5,6 3,10.5" />
        </svg>
      </button>
    </div>
  );
}
