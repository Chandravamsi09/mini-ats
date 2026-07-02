import { type ClassValue } from "clsx";
import { cn } from "@/lib/utils";

const transitionBase =
  "transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none";

/** Clickable cards and large link surfaces (jobs, roles, stat cards). */
export function cardMicroInteractionClass(...extra: ClassValue[]) {
  return cn(
    transitionBase,
    "hover:-translate-y-0.5 hover:border-border hover:shadow-md",
    "active:translate-y-0 active:scale-[0.99] active:shadow-sm",
    ...extra
  );
}

/** Compact list rows and inline links. */
export function rowMicroInteractionClass(...extra: ClassValue[]) {
  return cn(
    transitionBase,
    "hover:-translate-y-px hover:shadow-sm",
    "active:translate-y-0 active:shadow-none",
    ...extra
  );
}

/** Buttons and pill-style filter controls. */
export function buttonMicroInteractionClass(...extra: ClassValue[]) {
  return cn(
    transitionBase,
    "hover:-translate-y-px",
    "active:translate-y-0 active:scale-[0.99]",
    ...extra
  );
}
