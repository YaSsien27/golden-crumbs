import { useSyncExternalStore } from "react";
import * as cart from "@/lib/cart";
import { getCartSnapshot, getServerCartSnapshot, saveCart, subscribeToCart } from "@/lib/cartStore";

// The one way components read and change the cart.
export function useCart() {
  const items = useSyncExternalStore(subscribeToCart, getCartSnapshot, getServerCartSnapshot);

  return {
    items,
    itemCount: cart.countItems(items),
    subtotal: cart.getSubtotal(items),
    addItem: (product, quantity) => saveCart(cart.addItem(getCartSnapshot(), product, quantity)),
    updateQuantity: (productId, quantity) =>
      saveCart(cart.updateQuantity(getCartSnapshot(), productId, quantity)),
    removeItem: (productId) => saveCart(cart.removeItem(getCartSnapshot(), productId)),
    clearCart: () => saveCart([]),
  };
}
