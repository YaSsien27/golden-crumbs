import Image from "next/image";

// Square sweet photo. Without a photo, shows the sweet's first letter (DESIGN.md section 7).
// letterClass sets the letter size, e.g. "text-2xl" for small thumbnails.
export default function ProductImage({ name, imageUrl, sizes = "50vw", className = "", letterClass = "text-5xl" }) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl bg-rice ${className}`}>
      {imageUrl ? (
        <Image src={imageUrl} alt={name} fill sizes={sizes} className="object-cover" />
      ) : (
        <span
          aria-hidden="true"
          className={`flex h-full items-center justify-center font-display font-bold text-husk ${letterClass}`}
        >
          {name.charAt(0)}
        </span>
      )}
    </div>
  );
}
