// Pill tab look shared by PillTabs (buttons) and AdminNav (links).

// Lets a row of pills scroll sideways on phones, edge to edge.
export const PILL_ROW_SCROLL_CLASS = "-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0";

export function pillClass(isSelected) {
  const look = isSelected ? "bg-gold text-jaggery" : "border border-husk/30 bg-coconut";
  return `inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap ${look}`;
}
