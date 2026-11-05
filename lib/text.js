// "  " → null, " Cakes " → "Cakes". Empty form fields are saved as nothing (null).
export function blankToNull(text) {
  const trimmed = text.trim();
  return trimmed === "" ? null : trimmed;
}
