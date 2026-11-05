"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EmptyCart from "@/components/cart/EmptyCart";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import PageMessage from "@/components/ui/PageMessage";
import { useCart } from "@/hooks/useCart";
import { useHydrated } from "@/hooks/useHydrated";
import { useProfile } from "@/hooks/useProfile";
import { useShopSettings } from "@/hooks/useShopSettings";
import { ORDERS_PAUSED_MESSAGE } from "@/lib/orderRules";

// Loads what checkout needs, then shows the form (or the right message).
export default function Checkout() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { items, clearCart } = useCart();
  const { profile, loading: profileLoading } = useProfile();
  const { settings, loading: settingsLoading, error: settingsError } = useShopSettings();
  const [placedOrderNumber, setPlacedOrderNumber] = useState(null);

  function handlePlaced(orderNumber) {
    setPlacedOrderNumber(orderNumber);
    clearCart();
    router.push(`/order/${orderNumber}`);
  }

  if (placedOrderNumber) return <PageMessage>Order placed. Opening your order…</PageMessage>;
  if (!hydrated || profileLoading || settingsLoading) return <PageMessage>Loading…</PageMessage>;
  if (items.length === 0) return <EmptyCart />;
  if (settingsError) return <PageMessage>We couldn&apos;t load checkout. Please refresh the page.</PageMessage>;
  if (!settings.accepting_orders) {
    return <PageMessage>{ORDERS_PAUSED_MESSAGE}</PageMessage>;
  }

  return <CheckoutForm profile={profile} settings={settings} onPlaced={handlePlaced} />;
}
