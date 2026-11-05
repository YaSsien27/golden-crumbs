import { toWhatsAppNumber } from "@/lib/phone";

// A link that opens WhatsApp with a ready-made message (free, no API needed).
export function buildWhatsAppLink(phone, message) {
  return `https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(message)}`;
}
