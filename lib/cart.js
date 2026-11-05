// Cart rules as plain functions. They never change the list they're given;
// they return a new one. Cart item: { productId, name, price, imageUrl, quantity }.

export function addItem(items, product, quantity = 1) {
  const existing = items.find((item) => item.productId === product.id);
  if (existing) {
    return updateQuantity(items, product.id, existing.quantity + quantity);
  }
  return [
    ...items,
    {
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      imageUrl: product.image_url ?? null,
      quantity,
    },
  ];
}

export function updateQuantity(items, productId, quantity) {
  if (quantity < 1) return removeItem(items, productId);
  return items.map((item) => (item.productId === productId ? { ...item, quantity } : item));
}

export function removeItem(items, productId) {
  return items.filter((item) => item.productId !== productId);
}

export function countItems(items) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getSubtotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
