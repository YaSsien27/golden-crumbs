// Stage colours: the background behind a sweet on the menu.
// Each one comes with a text colour that is easy to read on it.
// Keep the keys in sync with supabase/005_stage_color.sql.

export const STAGE_COLORS = {
  chocolate: { label: "Chocolate", background: "#3B2418", text: "#F7EFE3" },
  caramel: { label: "Caramel", background: "#C08A4E", text: "#2A170E" },
  cream: { label: "Cream", background: "#EFE4D3", text: "#3B2418" },
  gold: { label: "Gold", background: "#D9A441", text: "#2A170E" },
  berry: { label: "Berry", background: "#6E2B3A", text: "#F7EFE3" },
  pistachio: { label: "Pistachio", background: "#B9C59A", text: "#2A170E" },
};

export const DEFAULT_STAGE_COLOR = "chocolate";

// Always returns a colour, even for an unknown or missing key.
export function getStageColor(key) {
  return STAGE_COLORS[key] ?? STAGE_COLORS[DEFAULT_STAGE_COLOR];
}
