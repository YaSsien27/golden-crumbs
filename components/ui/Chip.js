const TONES = {
  husk: "border-husk/30",
  leaf: "border-leaf",
  gold: "border-gold",
};

// Small pill label (DESIGN.md section 6), e.g. "Contains nuts" or "Stays fresh 5 days".
export default function Chip({ tone = "husk", children }) {
  return (
    <span className={`inline-flex items-center rounded-full border bg-coconut px-3 py-1 text-sm font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}
