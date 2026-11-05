// Order statuses in the order they happen (must match orders_status_check in the database).
export const ORDER_STEPS = [
  { status: "pending", label: "Placed" },
  { status: "awaiting_payment", label: "Awaiting payment" },
  { status: "paid", label: "Paid" },
  { status: "baking", label: "Baking" },
  { status: "dispatched", label: "Dispatched" },
  { status: "delivered", label: "Delivered" },
];

export const CANCELLED_STATUS = "cancelled";

const FINISHED_STATUSES = ["delivered", CANCELLED_STATUS];

// Customers can cancel only before paying (same rule as cancel_order in the database).
const CUSTOMER_CANCELLABLE = ["pending", "awaiting_payment"];

// The admin can cancel anything not yet sent.
const ADMIN_CANCELLABLE = ["pending", "awaiting_payment", "paid", "baking"];

export function getStatusLabel(status) {
  if (status === CANCELLED_STATUS) return "Cancelled";
  return ORDER_STEPS.find((step) => step.status === status)?.label ?? status;
}

export function isFinished(status) {
  return FINISHED_STATUSES.includes(status);
}

export function canCustomerCancel(status) {
  return CUSTOMER_CANCELLABLE.includes(status);
}

export function canAdminCancel(status) {
  return ADMIN_CANCELLABLE.includes(status);
}
