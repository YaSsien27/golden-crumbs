"use client";

import Container from "@/components/layout/Container";
import { useShopSettings } from "@/hooks/useShopSettings";
import { getEarliestNeededBy } from "@/lib/orderRules";
import { formatDate } from "@/lib/dates";

const DEFAULT_MESSAGE = "Every order is baked fresh for you.";

// The bake-date band: the first date customers can order for (DESIGN.md section 1).
export default function EarliestBakeDateBand() {
  const { settings } = useShopSettings();

  const message = settings?.accepting_orders
    ? `Order today for delivery from ${formatDate(getEarliestNeededBy(settings.min_notice_days))}`
    : DEFAULT_MESSAGE;

  return (
    <section className="bg-gold text-jaggery">
      <Container className="py-10 text-center md:py-14">
        <p className="font-display text-2xl font-bold tracking-tight md:text-4xl">{message}</p>
      </Container>
    </section>
  );
}
