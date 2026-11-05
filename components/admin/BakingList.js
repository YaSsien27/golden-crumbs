"use client";

import { useCallback, useState } from "react";
import PageMessage from "@/components/ui/PageMessage";
import PillTabs from "@/components/ui/PillTabs";
import TextField from "@/components/ui/TextField";
import { buttonClass } from "@/components/ui/buttonClass";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getOrdersToBake } from "@/services/orderService";
import { groupOrdersByDate } from "@/lib/bakingList";
import { orderLines } from "@/lib/orderMath";
import { addDays, formatDate, todayIso } from "@/lib/dates";
import { PageTitle, SectionTitle } from "@/components/ui/Headings";

const DEFAULT_DAYS_AHEAD = 7;

const VIEWS = [
  { value: "totals", label: "What to bake" },
  { value: "orders", label: "Orders" },
];

// What to bake for paid orders, day by day. Printable.
export default function BakingList() {
  const [range, setRange] = useState(() => ({ from: todayIso(), to: addDays(todayIso(), DEFAULT_DAYS_AHEAD) }));
  const [view, setView] = useState("totals");

  const load = useCallback(() => getOrdersToBake(range.from, range.to), [range]);
  const { data: orders, loading, error } = useAsyncData(load);

  const setDate = (field) => (value) => value && setRange((current) => ({ ...current, [field]: value }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PageTitle>Baking list</PageTitle>
        <button type="button" onClick={() => window.print()} className={buttonClass({ variant: "secondary", className: "print:hidden" })}>
          Print
        </button>
      </div>

      <div className="flex flex-wrap items-end gap-4 print:hidden">
        <TextField id="bake-from" label="From" type="date" value={range.from} onChange={setDate("from")} className="w-44" />
        <TextField id="bake-to" label="To" type="date" value={range.to} min={range.from} onChange={setDate("to")} className="w-44" />
        <PillTabs options={VIEWS} selected={view} onSelect={setView} label="Choose a view" />
      </div>

      <p className="text-sm text-husk">Paid orders and orders being baked, needed between these dates.</p>

      {loading && !orders && <PageMessage>Loading…</PageMessage>}
      {error && <PageMessage>We couldn&apos;t load the baking list. Please refresh the page.</PageMessage>}
      {orders?.length === 0 && <PageMessage>Nothing to bake for these dates.</PageMessage>}

      {orders?.length > 0 && (
        <ul className="flex flex-col gap-4">
          {groupOrdersByDate(orders).map((day) => (
            <li key={day.date} className="break-inside-avoid rounded-card bg-coconut p-5 shadow-counter">
              <SectionTitle>{formatDate(day.date)}</SectionTitle>
              {view === "totals" ? <DayTotals totals={day.totals} /> : <DayOrders orders={day.orders} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DayTotals({ totals }) {
  return (
    <ul className="mt-3 flex flex-col gap-1">
      {totals.map((total) => (
        <li key={total.name} className="text-lg">
          <strong>{total.quantity} ×</strong> {total.name}
        </li>
      ))}
    </ul>
  );
}

function DayOrders({ orders }) {
  return (
    <ul className="mt-3 flex flex-col gap-3">
      {orders.map((order) => (
        <li key={order.id} className="border-t border-husk/30 pt-3">
          <p className="font-semibold">
            {order.order_number} for {order.receiver_name}, {order.city}
          </p>
          <p className="text-husk">
            {orderLines(order)
              .map((line) => `${line.quantity} × ${line.name}`)
              .join(", ")}
          </p>
          {order.notes && <p className="whitespace-pre-line">Note: {order.notes}</p>}
        </li>
      ))}
    </ul>
  );
}
