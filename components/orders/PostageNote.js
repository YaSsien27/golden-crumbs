// Shown wherever a total appears before the postage is known (DESIGN.md section 6).
export default function PostageNote() {
  return (
    <p className="rounded-input bg-rice p-3 text-sm text-husk">
      Postage depends on your location. We&apos;ll add it and send you the final total.
    </p>
  );
}
