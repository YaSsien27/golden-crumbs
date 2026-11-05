import { inputClass, labelClass, textareaClass } from "@/components/ui/inputClass";

// Label + input (or textarea) + optional hint and error text.
// Extra props (type, min, autoComplete, …) go straight to the input.
export default function TextField({ id, label, value, onChange, hint, error, multiline = false, className = "", ...inputProps }) {
  const hintId = hint ? `${id}-hint` : null;
  const errorId = error ? `${id}-error` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const Field = multiline ? "textarea" : "input";

  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <Field
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={multiline ? textareaClass : inputClass}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-husk">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-chili">
          {error}
        </p>
      )}
    </div>
  );
}
