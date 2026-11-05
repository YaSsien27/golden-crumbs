"use client";

import Link from "next/link";
import { useCallback } from "react";
import DeliveryDetails from "@/components/orders/DeliveryDetails";
import OrderSummary from "@/components/orders/OrderSummary";
import PageMessage from "@/components/ui/PageMessage";
import { buttonClass } from "@/components/ui/buttonClass";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getMyOrder } from "@/services/orderService";
import { PageTitle, SectionTitle } from "@/components/ui/Headings";

export default function OrderConfirmation({ orderNumber }) {
  const load = useCallback(() => getMyOrder(orderNumber), [orderNumber]);
  const { data: order, loading, error } = useAsyncData(load);

  if (loading) return <PageMessage>Loading your order…</PageMessage>;
  if (error) return <PageMessage>We couldn&apos;t load your order. Please refresh the page.</PageMessage>;
  if (!order) return <PageMessage>We couldn&apos;t find this order.</PageMessage>;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="rounded-card bg-leaf p-6 text-white">
        <PageTitle>Thank you! Your order is placed.</PageTitle>
        <p className="mt-2 text-lg">
          Order number <strong>{order.order_number}</strong>
        </p>
      </div>

      <section className="rounded-card bg-coconut p-5 shadow-counter">
        <SectionTitle>What happens next</SectionTitle>
        <p className="mt-2 max-w-prose">
          We&apos;ll check the postage and send you the total. Then you pay by bank transfer, and we bake and post
          your order.
        </p>
      </section>

      <section className="grid gap-6 rounded-card bg-coconut p-5 shadow-counter md:grid-cols-2">
        <OrderSummary order={order} />
        <DeliveryDetails order={order} />
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/my-orders" className={buttonClass()}>
          View my orders
        </Link>
        <Link href="/menu" className={buttonClass({ variant: "secondary" })}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
