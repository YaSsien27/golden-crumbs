import Link from "next/link";
import Container from "@/components/layout/Container";
import AuthButton from "@/components/layout/AuthButton";
import AdminNavLink from "@/components/layout/AdminNavLink";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/my-orders", label: "My orders" },
];

const NAV_LINK_CLASS = "inline-flex min-h-11 items-center font-medium hover:underline";

// On phones: brand + login on the first row, links on the second row.
// On wider screens: everything on one row.
export default function SiteHeader() {
  return (
    <header className="border-b border-husk/30 bg-coconut print:hidden">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 py-2">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-xl font-bold">
          Golden Crumbs
        </Link>

        <nav aria-label="Main" className="order-last flex w-full gap-6 md:order-none md:w-auto">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={NAV_LINK_CLASS}>
              {link.label}
            </Link>
          ))}
          <AdminNavLink className={NAV_LINK_CLASS} />
        </nav>

        <AuthButton />
      </Container>
    </header>
  );
}
