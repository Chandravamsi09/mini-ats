"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { buttonMicroInteractionClass } from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";

const SCROLL_SHOW_THRESHOLD_PX = 500;
const NEAR_TOP_THRESHOLD_PX = 80;
const NEAR_BOTTOM_THRESHOLD_PX = 120;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function computeVisible(): boolean {
  const scrollY = window.scrollY;
  const innerHeight = window.innerHeight;
  const scrollHeight = document.documentElement.scrollHeight;

  if (scrollHeight <= innerHeight) {
    return false;
  }

  if (scrollY < NEAR_TOP_THRESHOLD_PX) {
    return false;
  }

  const scrolledEnough = scrollY >= SCROLL_SHOW_THRESHOLD_PX;
  const nearBottom =
    scrollY + innerHeight >= scrollHeight - NEAR_BOTTOM_THRESHOLD_PX;

  return scrolledEnough || nearBottom;
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  const updateVisibility = useCallback(() => {
    setVisible(computeVisible());
  }, []);

  useEffect(() => {
    updateVisibility();

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [updateVisibility]);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        buttonMicroInteractionClass(
          "fixed z-50 flex size-11 items-center justify-center rounded-full border border-border/60 bg-neutral-900 text-white shadow-md ring-1 ring-foreground/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none bottom-5 right-5 sm:bottom-6 sm:right-6"
        ),
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      )}
    >
      <ArrowUp className="size-5" strokeWidth={2.25} aria-hidden />
    </button>
  );
}
