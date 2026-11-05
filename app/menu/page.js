import Container from "@/components/layout/Container";
import MenuBrowser from "@/components/menu/MenuBrowser";
import { PageTitle } from "@/components/ui/Headings";

export const metadata = {
  title: "Menu | Golden Crumbs",
};

export default function MenuPage() {
  return (
    <Container className="py-10 md:py-14">
      <PageTitle>Our sweets</PageTitle>
      <p className="mt-2 text-husk">Everything is baked fresh for your order.</p>
      <div className="mt-6">
        <MenuBrowser />
      </div>
    </Container>
  );
}
