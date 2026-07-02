/** Fixed locale/timezone so server and client render identical date strings. */
const DISPLAY_LOCALE = "en-US";
const DISPLAY_TIME_ZONE = "UTC";

export function formatDisplayDateTime(value: Date | string | number): string {
  return new Intl.DateTimeFormat(DISPLAY_LOCALE, {
    timeZone: DISPLAY_TIME_ZONE,
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value));
}

export function formatDisplayInterviewDateTime(
  value: Date | string | number
): string {
  const formatted = new Intl.DateTimeFormat(DISPLAY_LOCALE, {
    timeZone: DISPLAY_TIME_ZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value));
  // "Tue, May 20, 2026, 10:00 AM" → "Tue, May 20, 2026 · 10:00 AM"
  const lastComma = formatted.lastIndexOf(",");
  if (lastComma === -1) return formatted;
  return `${formatted.slice(0, lastComma)} · ${formatted.slice(lastComma + 2)}`;
}
