import { formatDate } from "@/lib/dates";

// Receiver, address and needed-by date of an order.
export default function DeliveryDetails({ order }) {
  return (
    <dl className="flex flex-col gap-3">
      <div>
        <dt className="text-sm text-husk">Needed by</dt>
        <dd className="font-semibold">{formatDate(order.needed_by)}</dd>
      </div>
      <div>
        <dt className="text-sm text-husk">Send to</dt>
        <dd>
          <p className="font-semibold">{order.receiver_name}</p>
          <p>{order.phone}</p>
          <p className="whitespace-pre-line">{order.delivery_address}</p>
          <p>{[order.city, order.postal_code].filter(Boolean).join(" ")}</p>
        </dd>
      </div>
      {order.notes && (
        <div>
          <dt className="text-sm text-husk">Notes</dt>
          <dd className="whitespace-pre-line">{order.notes}</dd>
        </div>
      )}
    </dl>
  );
}
