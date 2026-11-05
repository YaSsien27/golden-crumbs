import { inputClass, labelClass } from "@/components/ui/inputClass";

export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <label htmlFor="menu-search" className={labelClass}>
        Search sweets
      </label>
      <input
        id="menu-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="e.g. love cake"
        className={inputClass}
      />
    </div>
  );
}
