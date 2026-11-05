import AdminOrderActions from "@/components/admin/AdminOrderActions";
import DeliveryDetails from "@/components/orders/DeliveryDetails";
import OrderSummary from "@/components/orders/OrderSummary";
import Chip from "@/components/ui/Chip";
import ConfirmButton from "@/components/ui/ConfirmButton";
import { buttonClass } from "@/components/ui/buttonClass";
import { updateOrder } from "@/services/orderService";
import { buildCustomerUpdate } from "@/lib/orderMessages";
import { canAdminCancel, getStatusLabel } from "@/lib/orderStatus";
import { formatDate, toShopDate } from "@/lib/dates";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// One order in the admin queue. isNew = arrived while the page was open.
export default function AdminOrderCard({ order, settings, isNew, onChanged }) {
  const customerPhone = order.profiles?.phone || order.phone;

  async function handleCancel() {
    await updateOrder(order.id, { status: "cancelled" });
    onChanged();
  }

  return (
    <article
      className={`flex flex-col gap-4 rounded-card p-5 shadow-counter ${isNew ? "bg-gold/10 ring-2 ring-gold" : "bg-coconut"}`}
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-lg font-semibold">{order.order_number}</h2>
          <Chip tone="gold">{getStatusLabel(order.status)}</Chip>
          {isNew && <Chip tone="gold">New</Chip>}
        </div>
        <p className="text-sm text-husk">Placed {formatDate(toShopDate(order.created_at))}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-sm text-husk">Customer</p>
            <p className="font-semibold">{order.profiles?.full_name ?? "Unknown"}</p>
            <p>{customerPhone}</p>
          </div>
          <DeliveryDetails order={order} />
        </div>
        <OrderSummary order={order} />
      </div>

      <AdminOrderActions key={order.status} order={order} onChanged={onChanged} />

      <div className="flex flex-wrap items-start gap-3 border-t border-husk/30 pt-4">
        {customerPhone && (
          <a
            href={buildWhatsAppLink(customerPhone, buildCustomerUpdate(order, settings))}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass({ variant: "secondary", size: "sm" })}
          >
            Send WhatsApp update
          </a>
        )}
        {canAdminCancel(order.status) && (
          <ConfirmButton label="Cancel order" confirmLabel="Yes, cancel order" onConfirm={handleCancel} />
        )}
      </div>
    </article>
  );
}
