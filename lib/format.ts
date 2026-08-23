export function formatPrice(usd: number): string {
  return `$${usd}`;
}

/** Formats a `YYYY-MM-DD` field value without shifting it across time zones. */
export function formatBookingDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function formatVariantCount(count: number, label: string): string {
  return `${count} ${label.toLowerCase()}${count === 1 ? "" : "s"}`;
}
