// Centres page content at the max width with the standard side padding (DESIGN.md section 4).
export default function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 md:px-8 ${className}`}>{children}</div>;
}
