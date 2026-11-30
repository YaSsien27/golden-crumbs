import { blankToNull } from "@/lib/text";
import { DEFAULT_STAGE_COLOR } from "@/lib/stageColors";
// Converts between a sweet in the database and the admin form's text fields.

// Database row (or null for a new sweet) → form values (all text)
export function toProductFormValues(product) {
  return {
    name: product?.name ?? "",
    price: product?.price?.toString() ?? "",
    category: product?.category ?? "",
    description: product?.description ?? "",
    ingredients: product?.ingredients ?? "",
    allergens: (product?.allergens ?? []).join(", "),
    servingSize: product?.serving_size ?? "",
    shelfLifeDays: product?.shelf_life_days?.toString() ?? "",
    stageColor: product?.stage_color ?? DEFAULT_STAGE_COLOR,
  };
}

// Returns { fieldName: "message" } for every problem. Empty object = all good.
export function validateProductForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter a name.";
  if (!(Number(values.price) > 0)) errors.price = "Please enter a price above 0.";
  if (values.shelfLifeDays.trim() && !(Number.isInteger(Number(values.shelfLifeDays)) && Number(values.shelfLifeDays) > 0)) {
    errors.shelfLifeDays = "Please enter a whole number of days, or leave it empty.";
  }
  return errors;
}

// Form values → database row. "nuts, eggs" becomes ["nuts", "eggs"].
export function toProductRow(values, imageUrl) {
  return {
    name: values.name.trim(),
    price: Number(values.price),
    category: blankToNull(values.category),
    description: blankToNull(values.description),
    ingredients: blankToNull(values.ingredients),
    allergens: values.allergens
      .split(",")
      .map((allergen) => allergen.trim())
      .filter(Boolean),
    serving_size: blankToNull(values.servingSize),
    shelf_life_days: values.shelfLifeDays.trim() ? Number(values.shelfLifeDays) : null,
    image_url: imageUrl,
    stage_color: values.stageColor,
  };
}
