import { orderLines } from "@/lib/orderMath";

// Groups orders (already sorted by needed-by date) into days, and adds up
// how many of each sweet are needed that day.
// → [{ date, orders, totals: [{ name, quantity }] }]
export function groupOrdersByDate(orders) {
  const days = new Map();

  for (const order of orders) {
    const day = days.get(order.needed_by) ?? { date: order.needed_by, orders: [], totals: new Map() };
    day.orders.push(order);
    for (const line of orderLines(order)) {
      day.totals.set(line.name, (day.totals.get(line.name) ?? 0) + line.quantity);
    }
    days.set(order.needed_by, day);
  }

  return [...days.values()].map((day) => ({
    ...day,
    totals: [...day.totals].map(([name, quantity]) => ({ name, quantity })),
  }));
}
