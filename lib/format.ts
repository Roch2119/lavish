export function formatPrice(usd: number): string {
  return `$${usd}`;
}

export function formatVariantCount(count: number, label: string): string {
  return `${count} ${label.toLowerCase()}${count === 1 ? "" : "s"}`;
}
