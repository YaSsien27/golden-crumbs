const priceFormatter = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });

// 1250 → "Rs. 1,250"
export function formatPrice(amount) {
  return `Rs. ${priceFormatter.format(Number(amount) || 0)}`;
}

// 5 → "Stays fresh 5 days", 1 → "Stays fresh 1 day"
export function formatShelfLife(days) {
  return `Stays fresh ${days} ${days === 1 ? "day" : "days"}`;
}
