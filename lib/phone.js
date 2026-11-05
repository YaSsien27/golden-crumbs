// Sri Lankan mobile number helpers.

// "+94 77 123 4567", "94771234567" or "077-123 4567" → "0771234567"
export function normalizePhone(input) {
  const digits = String(input ?? "").replace(/\D/g, "");
  if (digits.startsWith("94") && digits.length === 11) return `0${digits.slice(2)}`;
  return digits;
}

// 07XXXXXXXX (10 digits)
function isValidMobile(phone) {
  return /^07\d{8}$/.test(phone);
}

// The message to show for a mistyped number, or "" if it's fine.
export function getPhoneError(input) {
  return isValidMobile(normalizePhone(input)) ? "" : "Please enter a mobile number like 0771234567.";
}

// Customers log in with their phone number. Supabase needs an email,
// so each phone number gets a private internal address that is never shown.
export function phoneToLoginEmail(phone) {
  return `${phone}@goldencrumbs.app`;
}

// "0771234567" → "94771234567" (the format wa.me links need)
export function toWhatsAppNumber(phone) {
  const local = normalizePhone(phone);
  return local.startsWith("0") ? `94${local.slice(1)}` : local;
}
