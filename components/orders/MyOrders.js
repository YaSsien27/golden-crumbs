"use client";

import Link from "next/link";
import { useCallback, useEffect } from "react";
import MyOrderCard from "@/components/orders/MyOrderCard";
import PageMessage from "@/components/ui/PageMessage";
import { buttonClass } from "@/components/ui/buttonClass";
import { useAsyncData } from "@/hooks/useAsyncData";
import { useShopSettings } from "@/hooks/useShopSettings";
import { useUser } from "@/hooks/useUser";
import { getMyOrders, subscribeToOrderChanges } from "@/services/orderService";
import { isFinished } from "@/lib/orderStatus";
import { SectionTitle } from "@/components/ui/Headings";

// The logged-in customer's orders. Updates live when the admin changes a status.
export default function MyOrders() {
  const { user } = useUser();
  const userId = user?.id;

  const load = useCallback(() => getMyOrders(userId), [userId]);
  const { data: orders, loading, error, reload } = useAsyncData(load);
  const { settings } = useShopSettings();

  useEffect(() => subscribeToOrderChanges(reload, { userId }), [reload, userId]);

  if (loading && !orders) return <PageMessage>Loading your orders…</PageMessage>;
  if (error) return <PageMessage>We couldn&apos;t load your orders. Please refresh the page.</PageMessage>;

  if (orders.length === 0) {
    return (
      <PageMessage>
        <p>You haven&apos;t ordered yet.</p>
        <Link href="/menu" className={buttonClass({ className: "mt-4" })}>
          Browse sweets
        </Link>
      </PageMessage>
    );
  }

  const activeOrders = orders.filter((order) => !isFinished(order.status));
  const pastOrders = orders.filter((order) => isFinished(order.status));

  return (
    <div className="flex flex-col gap-10">
      {activeOrders.length > 0 && (
        <OrderGroup title="Current orders" orders={activeOrders} settings={settings} onChanged={reload} />
      )}
      {pastOrders.length > 0 && (
        <OrderGroup title="Past orders" orders={pastOrders} settings={settings} onChanged={reload} />
      )}
    </div>
  );
}

function OrderGroup({ title, orders, settings, onChanged }) {
  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <ul className="mt-4 flex flex-col gap-4">
        {orders.map((order) => (
          <li key={order.id}>
            <MyOrderCard order={order} settings={settings} onChanged={onChanged} />
          </li>
        ))}
      </ul>
    </section>
  );
}
