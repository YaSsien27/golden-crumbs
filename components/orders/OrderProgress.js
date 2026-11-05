import { ORDER_STEPS } from "@/lib/orderStatus";

const DOT_CLASS = {
  done: "bg-leaf text-white",
  current: "bg-gold text-jaggery",
  upcoming: "border border-husk/30 text-husk",
};

// Placed → Awaiting payment → Paid → Baking → Dispatched → Delivered.
// Vertical on phones, horizontal on wider screens (DESIGN.md section 6).
export default function OrderProgress({ status }) {
  // Delivered is the end, so every step shows as done.
  const currentIndex = status === "delivered" ? ORDER_STEPS.length : ORDER_STEPS.findIndex((step) => step.status === status);

  return (
    <ol className="flex flex-col gap-2 md:flex-row md:gap-0">
      {ORDER_STEPS.map((step, index) => {
        const state = index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";
        return (
          <li
            key={step.status}
            aria-current={state === "current" ? "step" : undefined}
            className="flex items-center gap-2 md:flex-1 md:flex-col md:text-center"
          >
            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${DOT_CLASS[state]}`}
            >
              {state === "done" ? "✓" : index + 1}
            </span>
            <span className={`text-sm ${state === "upcoming" ? "text-husk" : "font-semibold"}`}>{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
