import { formatPrice } from "@/lib/format";

// "2 × Love cake ..... Rs. 3,600" lines. `lines` is [{ id, name, quantity, total }].
export default function OrderItemsList({ lines }) {
  return (
    <ul className="flex flex-col gap-2">
      {lines.map((line) => (
        <li key={line.id} className="flex justify-between gap-4">
          <span>
            {line.quantity} × {line.name}
          </span>
          <span className="text-right">{formatPrice(line.total)}</span>
        </li>
      ))}
    </ul>
  );
}
