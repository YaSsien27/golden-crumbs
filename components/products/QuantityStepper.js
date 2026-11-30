// – 1 + control. The parent keeps the number; this only shows it and reports changes.
export default function QuantityStepper({ value, onChange, label, min = 1, max = 99, className = "" }) {
  const stepButtonClass =
    "flex size-11 items-center justify-center rounded-full text-xl font-semibold disabled:opacity-40";

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex h-11 items-center rounded-full border border-husk/30 bg-coconut text-jaggery ${className}`}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={stepButtonClass}
      >
        –
      </button>
      <span aria-live="polite" className="min-w-8 text-center font-semibold">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={stepButtonClass}
      >
        +
      </button>
    </div>
  );
}
