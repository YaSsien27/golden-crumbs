import { supabase } from "@/lib/supabase";
import { uniqueId } from "@/lib/uniqueId";

// An order with its items (and each item's current sweet, used for "Reorder").
const ORDER_FIELDS = `
  id, order_number, status, receiver_name, phone, delivery_address, city, postal_code,
  needed_by, notes, subtotal, delivery_fee, courier_name, tracking_number, paid_at, created_at,
  order_items (id, quantity, price, product_id, product_name, products (id, name, price, image_url, is_active))
`;

// Admin also sees who placed the order.
const ADMIN_ORDER_FIELDS = `${ORDER_FIELDS}, profiles (full_name, phone)`;

const STATUSES_TO_BAKE = ["paid", "baking"];

// ---- Customers ----

// Places the order through the database function (it checks every rule again).
// Returns the order number, e.g. "GC-1001".
export async function placeOrder({ items, receiverName, phone, address, city, postalCode, neededBy, notes }) {
  const { data, error } = await supabase.rpc("place_order", {
    p_items: items.map((item) => ({ product_id: item.productId, quantity: item.quantity })),
    p_receiver_name: receiverName.trim(),
    p_phone: phone,
    p_address: address.trim(),
    p_city: city.trim(),
    p_postal_code: postalCode.trim() || null,
    p_needed_by: neededBy,
    p_notes: notes.trim() || null,
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function getMyOrder(orderNumber) {
  const { data, error } = await supabase.from("orders").select(ORDER_FIELDS).eq("order_number", orderNumber).maybeSingle();
  if (error) throw error;
  return data;
}

// Newest first.
export async function getMyOrders(userId) {
  const { data, error } = await supabase
    .from("orders")
    .select(ORDER_FIELDS)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

// Only allowed before payment (checked again by the database).
export async function cancelMyOrder(orderNumber) {
  const { error } = await supabase.rpc("cancel_order", { p_order_number: orderNumber });
  if (error) throw new Error(error.message);
}

// Calls onChange(payload) whenever an order is added or changed.
// Pass userId to listen to one customer's orders only. Returns a function that stops listening.
export function subscribeToOrderChanges(onChange, { userId } = {}) {
  const channel = supabase
    .channel(`orders-${uniqueId()}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "orders", ...(userId ? { filter: `user_id=eq.${userId}` } : {}) },
      onChange,
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}

// ---- Admin (the database only allows these for the admin) ----

// Soonest needed-by date first.
export async function getAllOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select(ADMIN_ORDER_FIELDS)
    .order("needed_by", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}

export async function updateOrder(orderId, changes) {
  const { error } = await supabase.from("orders").update(changes).eq("id", orderId);
  if (error) throw error;
}

// Paid or baking orders needed between two dates ("YYYY-MM-DD"), soonest first.
export async function getOrdersToBake(fromDate, toDate) {
  const { data, error } = await supabase
    .from("orders")
    .select(ORDER_FIELDS)
    .in("status", STATUSES_TO_BAKE)
    .gte("needed_by", fromDate)
    .lte("needed_by", toDate)
    .order("needed_by", { ascending: true });
  if (error) throw error;
  return data;
}
