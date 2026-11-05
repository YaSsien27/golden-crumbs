import PillTabs from "@/components/ui/PillTabs";
import { ALL_CATEGORIES } from "@/lib/productFilters";

// "All" plus one tab per category.
export default function CategoryTabs({ categories, selected, onSelect }) {
  const options = [
    { value: ALL_CATEGORIES, label: "All" },
    ...categories.map((category) => ({ value: category, label: category })),
  ];

  return <PillTabs options={options} selected={selected} onSelect={onSelect} label="Filter by category" />;
}
