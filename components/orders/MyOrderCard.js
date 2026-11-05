import OrderProgress from "@/components/orders/OrderProgress";
import OrderSummary from "@/components/orders/OrderSummary";
import PaymentBox from "@/components/orders/PaymentBox";
import TrackingBox from "@/components/orders/TrackingBox";
import ReorderButton from "@/components/orders/ReorderButton";
import ConfirmButton from "@/components/ui/ConfirmButton";
import { cancelMyOrder } from "@/services/orderService";
import { CANCELLED_STATUS, canCustomerCancel } from "@/lib/orderStatus";
import { formatDate } from "@/lib/dates";

const SHOWS_TRACKING = ["dispatched", "delivered"];

// One order on the customer's My Orders page.
export default function MyOrderCard({ order, settings, onChanged }) {
  const isCancelled = order.status === CANCELLED_STATUS;

  async function handleCancel() {
    await cancelMyOrder(order.order_number);
    onChanged();
  }

  return (
    <article className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-semibold">Order {order.order_number}</h2>
        <p className="text-sm text-husk">Needed by {formatDate(order.needed_by)}</p>
      </header>

      {isCancelled ? (
        <p className="rounded-input bg-chili p-3 text-white">This order was cancelled.</p>
      ) : (
        <OrderProgress status={order.status} />
      )}

      {order.status === "awaiting_payment" && <PaymentBox order={order} settings={settings} />}
      {SHOWS_TRACKING.includes(order.status) && order.courier_name && <TrackingBox order={order} />}

      <OrderSummary order={order} />

      <div className="flex flex-wrap items-start gap-3">
        {canCustomerCancel(order.status) && (
          <ConfirmButton label="Cancel order" confirmLabel="Yes, cancel order" onConfirm={handleCancel} />
        )}
        <ReorderButton order={order} />
      </div>
    </article>
  );
}
