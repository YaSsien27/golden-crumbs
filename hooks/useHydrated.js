import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false while the page is first drawn on the server, true once it runs in the browser.
// Used so the cart (saved in the browser) doesn't briefly look empty.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
