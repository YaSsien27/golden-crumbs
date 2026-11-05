import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import OrdersPausedBanner from "@/components/layout/OrdersPausedBanner";
import FloatingCartButton from "@/components/cart/FloatingCartButton";

// Headings, brand and prices
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Body text, buttons and forms
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata = {
  title: "Golden Crumbs",
  description: "Sweets baked fresh to order in Sri Lanka and sent by post or courier.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <OrdersPausedBanner />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingCartButton />
      </body>
    </html>
  );
}
