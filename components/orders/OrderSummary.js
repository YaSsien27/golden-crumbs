import OrderItemsList from "@/components/orders/OrderItemsList";
import SummaryRow from "@/components/orders/SummaryRow";
import { getAmountToPay, hasPostage, orderLines } from "@/lib/orderMath";
import { formatPrice } from "@/lib/format";

// Items, sweets total, postage and amount to pay for a placed order.
export default function OrderSummary({ order }) {
  return (
    <div>
      <OrderItemsList lines={orderLines(order)} />
      <dl className="mt-3 flex flex-col gap-1 border-t border-husk/30 pt-3">
        <SummaryRow label="Sweets total" value={formatPrice(order.subtotal)} />
        {hasPostage(order) ? (
          <>
            <SummaryRow label="Postage" value={formatPrice(order.delivery_fee)} />
            <SummaryRow label="Amount to pay" value={formatPrice(getAmountToPay(order))} strong />
          </>
        ) : (
          <SummaryRow label="Postage" value="We'll confirm it soon" />
        )}
      </dl>
    </div>
  );
}
