import { Schibsted_Grotesk, Figtree } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import OrdersPausedBanner from "@/components/layout/OrdersPausedBanner";
import FloatingCartButton from "@/components/cart/FloatingCartButton";

// Headings, brand and prices
const display = Schibsted_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
});

// Body text, buttons and forms
const figtree = Figtree({
  variable: "--font-body-face",
  subsets: ["latin"],
});

export const metadata = {
  title: "Golden Crumbs",
  description: "Sweets baked fresh to order.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${figtree.variable} h-full antialiased`}>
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
