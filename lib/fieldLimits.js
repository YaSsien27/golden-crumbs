// Maximum lengths for text fields. The database refuses anything longer
// (supabase/003_security_limits.sql) — keep these numbers the same as there.
export const FIELD_LIMITS = {
  personName: 100,
  phoneInput: 15, // allows typing "+94 77 123 4567"; it's saved as 0771234567
  address: 300,
  city: 80,
  postalCode: 10,
  notes: 500,
  courier: 80,
  trackingNumber: 80,
  productName: 100,
  category: 50,
  longText: 1000, // description, ingredients
  allergens: 300,
  servingSize: 100,
  bankText: 100, // bank name, branch, account name
  bankAccountNumber: 30,
};
