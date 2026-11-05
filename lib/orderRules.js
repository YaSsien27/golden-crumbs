import { addDays, todayIso } from "@/lib/dates";

// Shown when the admin has turned "Accepting orders" off.
export const ORDERS_PAUSED_MESSAGE = "We're not taking new orders right now. Please check back soon.";

// The first "needed by" date a customer can choose.
// Must match the check in place_order (supabase/001_schema.sql): today + min_notice_days.
export function getEarliestNeededBy(minNoticeDays) {
  return addDays(todayIso(), minNoticeDays);
}
