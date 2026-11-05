import { PILL_ROW_SCROLL_CLASS, pillClass } from "@/components/ui/pillClass";
// A row of pill buttons where one is selected. Scrolls sideways on phones.
// options: [{ value, label }]
export default function PillTabs({ options, selected, onSelect, label }) {
  return (
    <div className={PILL_ROW_SCROLL_CLASS}>
      <div role="group" aria-label={label} className="flex w-max gap-2">
        {options.map((option) => {
          const isSelected = option.value === selected;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.value)}
              className={pillClass(isSelected)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
