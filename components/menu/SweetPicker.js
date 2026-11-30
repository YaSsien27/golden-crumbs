import ProductImage from "@/components/products/ProductImage";

// Small framed thumbnails of the sweets. The selected one has a gold frame.
// Colours follow the stage's text colour, so it fits any stage colour.
export default function SweetPicker({ products, selectedId, onSelect, className = "" }) {
  return (
    <ul aria-label="Choose a sweet" className={`flex gap-3 overflow-x-auto p-1 ${className}`}>
      {products.map((product) => {
        const isSelected = product.id === selectedId;
        return (
          <li key={product.id} className="shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product.id)}
              aria-pressed={isSelected}
              aria-label={product.name}
              className={`block w-20 rounded-2xl border p-1.5 transition-colors motion-reduce:transition-none ${
                isSelected ? "border-2 border-gold" : "border-current/30 hover:border-current/70"
              }`}
            >
              <ProductImage name={product.name} imageUrl={product.image_url} sizes="80px" letterClass="text-2xl" className="rounded-xl" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
