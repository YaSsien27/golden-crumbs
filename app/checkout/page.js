import Container from "@/components/layout/Container";
import RequireAuth from "@/components/auth/RequireAuth";
import Checkout from "@/components/checkout/Checkout";
import { PageTitle } from "@/components/ui/Headings";

export const metadata = {
  title: "Checkout | Golden Crumbs",
};

export default function CheckoutPage() {
  return (
    <Container className="py-10 md:py-14">
      <PageTitle>Checkout</PageTitle>
      <div className="mt-6">
        <RequireAuth>
          <Checkout />
        </RequireAuth>
      </div>
    </Container>
  );
}
