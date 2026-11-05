"use client";

import { useEffect, useState } from "react";
import AdminOrderCard from "@/components/admin/AdminOrderCard";
import PageMessage from "@/components/ui/PageMessage";
import PillTabs from "@/components/ui/PillTabs";
import { useAsyncData } from "@/hooks/useAsyncData";
import { useShopSettings } from "@/hooks/useShopSettings";
import { getAllOrders, subscribeToOrderChanges } from "@/services/orderService";
import { playNewOrderSound } from "@/lib/newOrderSound";
import { PageTitle } from "@/components/ui/Headings";

const FILTERS = [
  { value: "pending", label: "New" },
  { value: "awaiting_payment", label: "Awaiting payment" },
  { value: "paid", label: "Paid" },
  { value: "baking", label: "Baking" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

// The admin order queue. New orders appear live with a sound and a highlight.
export default function AdminOrders() {
  const { data: orders, loading, error, reload } = useAsyncData(getAllOrders);
  const { settings } = useShopSettings();
  const [filter, setFilter] = useState("pending");
  const [newOrderIds, setNewOrderIds] = useState(() => new Set());

  useEffect(
    () =>
      subscribeToOrderChanges((change) => {
        if (change.eventType === "INSERT") {
          playNewOrderSound();
          setNewOrderIds((current) => new Set(current).add(change.new.id));
        }
        reload();
      }),
    [reload],
  );

  if (loading && !orders) return <PageMessage>Loading orders…</PageMessage>;
  if (error) return <PageMessage>We couldn&apos;t load the orders. Please refresh the page.</PageMessage>;

  const countFor = (status) => orders.filter((order) => order.status === status).length;
  const options = FILTERS.map((option) => ({ ...option, label: `${option.label} (${countFor(option.value)})` }));
  const visibleOrders = orders.filter((order) => order.status === filter);

  return (
    <div className="flex flex-col gap-6">
      <PageTitle>Orders</PageTitle>
      <PillTabs options={options} selected={filter} onSelect={setFilter} label="Filter orders by status" />

      {visibleOrders.length === 0 ? (
        <PageMessage>No orders here right now.</PageMessage>
      ) : (
        <ul className="flex flex-col gap-4">
          {visibleOrders.map((order) => (
            <li key={order.id}>
              <AdminOrderCard
                order={order}
                settings={settings}
                isNew={newOrderIds.has(order.id)}
                onChanged={reload}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
