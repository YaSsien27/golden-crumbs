// Money and item helpers for orders and the cart.

// Cart items → lines for OrderItemsList
export function cartLines(items) {
  return items.map((item) => ({
    id: item.productId,
    name: item.name,
    quantity: item.quantity,
    total: item.price * item.quantity,
  }));
}

// Order items from the database → lines for OrderItemsList.
// Uses the name saved with the order, so hidden sweets still show their name.
export function orderLines(order) {
  return (order.order_items ?? []).map((item) => ({
    id: item.id,
    name: item.product_name ?? item.products?.name ?? "Sweet",
    quantity: item.quantity,
    total: Number(item.price) * item.quantity,
  }));
}

// The admin has added the postage.
export function hasPostage(order) {
  return order.delivery_fee !== null && order.delivery_fee !== undefined;
}

// Sweets + postage
export function getAmountToPay(order) {
  return Number(order.subtotal ?? 0) + Number(order.delivery_fee ?? 0);
}
