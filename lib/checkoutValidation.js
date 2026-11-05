import { getPhoneError } from "@/lib/phone";
import { formatDate } from "@/lib/dates";

// Returns { fieldName: "message" } for every problem. Empty object = all good.
// The database checks these again when the order is placed.
export function validateCheckout(values, earliestNeededBy) {
  const errors = {};
  if (!values.receiverName.trim()) errors.receiverName = "Please enter the receiver's name.";
  const phoneError = getPhoneError(values.phone);
  if (phoneError) errors.phone = phoneError;
  if (!values.address.trim()) errors.address = "Please enter the delivery address.";
  if (!values.city.trim()) errors.city = "Please enter the city.";
  if (!values.neededBy) {
    errors.neededBy = "Please choose the date you need it.";
  } else if (values.neededBy < earliestNeededBy) {
    errors.neededBy = `Please choose ${formatDate(earliestNeededBy)} or later.`;
  }
  return errors;
}
