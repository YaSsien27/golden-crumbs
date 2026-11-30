import { STAGE_COLORS, getStageColor } from "@/lib/stageColors";
import { labelClass } from "@/components/ui/inputClass";

// Row of colour swatches (radio buttons) plus a small preview of the menu stage.
export default function StageColorPicker({ value, onChange, sweetName }) {
  const preview = getStageColor(value);

  return (
    <fieldset>
      <legend className={labelClass}>Stage colour</legend>
      <p className="mb-3 text-sm text-husk">The background behind this sweet on the menu.</p>

      <div className="flex flex-wrap gap-3">
        {Object.entries(STAGE_COLORS).map(([key, color]) => (
          <label key={key} className="flex cursor-pointer flex-col items-center gap-1 text-sm">
            <input
              type="radio"
              name="stage-color"
              value={key}
              checked={value === key}
              onChange={() => onChange(key)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: color.background }}
              className="size-10 rounded-full shadow-counter peer-checked:ring-2 peer-checked:ring-jaggery peer-checked:ring-offset-2 peer-checked:ring-offset-coconut peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-jaggery"
            />
            {color.label}
          </label>
        ))}
      </div>

      <div
        style={{ backgroundColor: preview.background, color: preview.text }}
        className="mt-4 flex h-20 items-center rounded-card px-5 font-display text-xl font-bold transition-colors duration-300 motion-reduce:transition-none"
      >
        {sweetName.trim() || "Your sweet"}
      </div>
    </fieldset>
  );
}
