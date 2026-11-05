"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PILL_ROW_SCROLL_CLASS, pillClass } from "@/components/ui/pillClass";

const LINKS = [
  { href: "/admin", label: "Orders" },
  { href: "/admin/products", label: "Sweets" },
  { href: "/admin/baking-list", label: "Baking list" },
  { href: "/admin/settings", label: "Settings" },
];

// The admin tab bar (DESIGN.md section 5).
export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className={`${PILL_ROW_SCROLL_CLASS} print:hidden`}>
      <ul className="flex w-max gap-2">
        {LINKS.map((link) => {
          const isCurrent = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={pillClass(isCurrent)}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
