import { buttonClass } from "@/components/ui/buttonClass";
import { getAmountToPay } from "@/lib/orderMath";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// Shown while an order is awaiting payment (DESIGN.md section 6).
export default function PaymentBox({ order, settings }) {
  const hasBankDetails = Boolean(settings?.bank_account_number);
  const slipMessage = `Hi Golden Crumbs, here is my payment slip for order ${order.order_number}.`;

  return (
    <section className="rounded-card border-2 border-gold bg-coconut p-4">
      <h3 className="font-display text-lg font-bold">Please pay {formatPrice(getAmountToPay(order))}</h3>
      <p className="mt-1 text-sm text-husk">
        Sweets {formatPrice(order.subtotal)} + postage {formatPrice(order.delivery_fee)}
      </p>

      {hasBankDetails ? (
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-husk">Bank</dt>
          <dd>{[settings.bank_name, settings.bank_branch].filter(Boolean).join(", ")}</dd>
          <dt className="text-husk">Account name</dt>
          <dd>{settings.bank_account_name}</dd>
          <dt className="text-husk">Account number</dt>
          <dd className="font-semibold">{settings.bank_account_number}</dd>
          <dt className="text-husk">Reference</dt>
          <dd className="font-semibold">{order.order_number}</dd>
        </dl>
      ) : (
        <p className="mt-3 text-sm">Bank details coming soon. Please message us on WhatsApp for payment details.</p>
      )}

      {settings?.whatsapp_number && (
        <a
          href={buildWhatsAppLink(settings.whatsapp_number, slipMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ size: "sm", className: "mt-4" })}
        >
          Send payment slip on WhatsApp
        </a>
      )}
    </section>
  );
}
