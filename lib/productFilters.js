// Menu filtering rules as plain functions.

export const ALL_CATEGORIES = "all";

// Each category once, in the order the sweets appear.
export function getCategories(products) {
  return [...new Set(products.map((product) => product.category).filter(Boolean))];
}

// Sweets in the chosen category whose name contains the search text (any letter case).
export function filterProducts(products, { category = ALL_CATEGORIES, search = "" }) {
  const term = search.trim().toLowerCase();
  return products.filter(
    (product) =>
      (category === ALL_CATEGORIES || product.category === category) &&
      (!term || product.name.toLowerCase().includes(term)),
  );
}
