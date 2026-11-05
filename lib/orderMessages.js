import { getAmountToPay } from "@/lib/orderMath";
import { formatDate } from "@/lib/dates";
import { formatPrice } from "@/lib/format";

// Ready-made WhatsApp message to the customer for the order's current status.
export function buildCustomerUpdate(order, settings) {
  const name = order.profiles?.full_name || order.receiver_name;
  const number = order.order_number;

  switch (order.status) {
    case "pending":
      return `Hi ${name}, thank you for your Golden Crumbs order ${number}. We're checking the postage and will send you the total soon.`;
    case "awaiting_payment":
      return [
        `Hi ${name}, the total for your Golden Crumbs order ${number} is ${formatPrice(getAmountToPay(order))}`,
        `(sweets ${formatPrice(order.subtotal)} + postage ${formatPrice(order.delivery_fee)}).`,
        bankDetailsText(settings),
        `Please use ${number} as the reference and send us the payment slip. Thank you!`,
      ]
        .filter(Boolean)
        .join(" ");
    case "paid":
      return `Hi ${name}, we've received your payment for order ${number}. Thank you! We'll bake it fresh for ${formatDate(order.needed_by)}.`;
    case "baking":
      return `Hi ${name}, your order ${number} is being baked now.`;
    case "dispatched":
      return [
        `Hi ${name}, your order ${number} is on its way with ${order.courier_name}.`,
        order.tracking_number && `Tracking number: ${order.tracking_number}.`,
      ]
        .filter(Boolean)
        .join(" ");
    case "delivered":
      return `Hi ${name}, your order ${number} has been delivered. Enjoy, and thank you for choosing Golden Crumbs!`;
    default:
      return `Hi ${name}, your Golden Crumbs order ${number} has been cancelled.`;
  }
}

function bankDetailsText(settings) {
  if (!settings?.bank_account_number) return null;
  const bank = [settings.bank_name, settings.bank_branch].filter(Boolean).join(", ");
  return `Please transfer to ${bank}, account name ${settings.bank_account_name}, account number ${settings.bank_account_number}.`;
}
