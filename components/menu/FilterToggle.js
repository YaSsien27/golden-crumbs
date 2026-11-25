import FilterIcon from "@/components/icons/FilterIcon";

// Filter button inside the search box. Opens and closes the category tabs.
// A small gold dot shows when a category (other than "All") is picked.
export default function FilterToggle({ open, active, onToggle, controlsId }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={active ? "Filter by category (a category is selected)" : "Filter by category"}
      className={`relative flex size-11 items-center justify-center rounded-full text-jaggery hover:bg-rice ${open ? "bg-rice" : ""}`}
    >
      <FilterIcon className="size-5" />
      {active && <span aria-hidden="true" className="absolute top-2 right-2 size-2 rounded-full bg-gold" />}
    </button>
  );
}
