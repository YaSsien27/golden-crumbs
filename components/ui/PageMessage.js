// A short centred message for loading, errors and empty pages.
export default function PageMessage({ children }) {
  return <div className="py-12 text-center text-husk">{children}</div>;
}
