import Container from "@/components/layout/Container";
import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata = {
  title: "Menu | Golden Crumbs",
};

export default function MenuPage() {
  return (
    <Container className="py-8 md:py-12">
      {/* Hidden heading: screen readers still announce the page, but nothing shows on screen */}
      <h1 className="sr-only">Menu</h1>
      <MenuBrowser />
    </Container>
  );
}
