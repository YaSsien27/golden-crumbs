// A red error message that screen readers announce straight away.
export default function FormError({ children, className = "" }) {
  if (!children) return null;
  return (
    <p role="alert" className={`text-chili ${className}`}>
      {children}
    </p>
  );
}
