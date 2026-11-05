import Container from "@/components/layout/Container";
import CartView from "@/components/cart/CartView";
import { PageTitle } from "@/components/ui/Headings";

export const metadata = {
  title: "Your cart | Golden Crumbs",
};

export default function CartPage() {
  return (
    <Container className="py-10 md:py-14">
      <PageTitle>Your cart</PageTitle>
      <div className="mt-6">
        <CartView />
      </div>
    </Container>
  );
}
