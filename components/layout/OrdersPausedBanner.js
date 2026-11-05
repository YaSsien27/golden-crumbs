"use client";

import Container from "@/components/layout/Container";
import { useShopSettings } from "@/hooks/useShopSettings";
import { ORDERS_PAUSED_MESSAGE } from "@/lib/orderRules";

// Shown under the header when the admin has turned "Accepting orders" off.
export default function OrdersPausedBanner() {
  const { settings } = useShopSettings();

  if (!settings || settings.accepting_orders) return null;

  return (
    <div role="status" className="bg-jaggery text-white print:hidden">
      <Container className="py-3 text-sm">
        {ORDERS_PAUSED_MESSAGE}
      </Container>
    </div>
  );
}
