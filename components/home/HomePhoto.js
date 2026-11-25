import Image from "next/image";

// A photo on the home page. Until the real photo is added, it shows a plain box
// that says which file to add, so the layout can be checked first.
// placeholderClass sets the empty box colours, e.g. for a dark section.
export default function HomePhoto({ src, alt, missingHint, className = "", placeholderClass = "bg-rice text-husk", sizes = "(min-width: 768px) 50vw, 100vw", priority = false }) {
  return (
    <div className={`relative overflow-hidden rounded-card ${src ? "" : placeholderClass} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <p className="flex h-full items-center justify-center p-6 text-center text-sm">
          {missingHint}
        </p>
      )}
    </div>
  );
}
