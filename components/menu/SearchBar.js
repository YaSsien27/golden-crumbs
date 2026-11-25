import { inputClass } from "@/components/ui/inputClass";
import SearchIcon from "@/components/icons/SearchIcon";

// Search box with a search icon on the left.
// `action` is optional and sits inside the box on the right (e.g. the filter button).
export default function SearchBar({ value, onChange, action = null }) {
  return (
    <div className="relative">
      {/* The label is hidden on screen; the placeholder says what the box is for */}
      <label htmlFor="menu-search" className="sr-only">
        Search sweets
      </label>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-husk" />
      <input
        id="menu-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search sweets"
        className={`${inputClass} pl-12! ${action ? "pr-14!" : ""}`}
      />
      {action && <div className="absolute top-1/2 right-1 -translate-y-1/2">{action}</div>}
    </div>
  );
}
