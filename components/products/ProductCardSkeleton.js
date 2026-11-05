// Grey placeholder shown where a sweet card will appear while loading.
// Pass the height (and any width) in className, e.g. "h-64".
export default function ProductCardSkeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-card bg-coconut motion-reduce:animate-none ${className}`}
    />
  );
}
