// Heading styles from DESIGN.md section 3, so every page uses the same sizes.

// H1: page titles
export function PageTitle({ children, className = "" }) {
  return <h1 className={`font-display text-[28px] font-bold md:text-4xl ${className}`}>{children}</h1>;
}

// H2: section and card titles. Use as="legend" inside a <fieldset>.
export function SectionTitle({ as: Tag = "h2", id, className = "", children }) {
  return (
    <Tag id={id} className={`font-display text-[22px] font-semibold md:text-[26px] ${className}`}>
      {children}
    </Tag>
  );
}
