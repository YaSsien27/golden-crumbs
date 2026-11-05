// Dates are handled as "YYYY-MM-DD" text (the same format the database uses),
// so there are no time-zone surprises. "Today" is always Sri Lanka's today.

const SHOP_TIME_ZONE = "Asia/Colombo";

const isoFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: SHOP_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const displayFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  weekday: "short",
  day: "numeric",
  month: "short",
});

function toUtcDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`);
}

// Today's date in Sri Lanka, e.g. "2026-11-05"
export function todayIso() {
  return isoFormatter.format(new Date());
}

// A database timestamp → its date in Sri Lanka, e.g. "2026-11-05"
export function toShopDate(timestamp) {
  return isoFormatter.format(new Date(timestamp));
}

// addDays("2026-11-05", 3) → "2026-11-08"
export function addDays(isoDate, days) {
  const date = toUtcDate(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

// "2026-11-14" → "Sat, 14 Nov"
export function formatDate(isoDate) {
  const parts = Object.fromEntries(
    displayFormatter.formatToParts(toUtcDate(isoDate)).map((part) => [part.type, part.value]),
  );
  return `${parts.weekday}, ${parts.day} ${parts.month}`;
}
