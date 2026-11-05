// Button looks from DESIGN.md section 6, shared by <button> and <Link>.
// Example: className={buttonClass({ variant: "secondary", size: "sm" })}

const BASE = "inline-flex items-center justify-center rounded-full font-semibold disabled:opacity-40";

const SIZES = {
  md: "min-h-12 px-6",
  sm: "min-h-11 px-4 text-sm",
};

const VARIANTS = {
  primary: "bg-gold text-jaggery",
  secondary: "border border-jaggery bg-coconut text-jaggery",
  danger: "border border-chili bg-coconut text-chili",
};

export function buttonClass({ variant = "primary", size = "md", className = "" } = {}) {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`;
}
