// Keeps the cart in the browser (localStorage) so guests keep their cart
// between visits. Used through hooks/useCart.js.

const STORAGE_KEY = "golden-crumbs-cart";
const EMPTY_CART = [];

let cachedItems = null;
const listeners = new Set();

function readFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

export function getCartSnapshot() {
  if (cachedItems === null) cachedItems = readFromStorage();
  return cachedItems;
}

// The server has no localStorage, so it always renders an empty cart.
export function getServerCartSnapshot() {
  return EMPTY_CART;
}

export function subscribeToCart(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function saveCart(items) {
  cachedItems = items;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage can be blocked (e.g. private mode); the cart still works for this visit.
  }
  listeners.forEach((listener) => listener());
}
