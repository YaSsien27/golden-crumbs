import Container from "@/components/layout/Container";
import RequireAuth from "@/components/auth/RequireAuth";
import OrderConfirmation from "@/components/orders/OrderConfirmation";

export const metadata = {
  title: "Order placed | Golden Crumbs",
};

export default async function OrderPage({ params }) {
  const { orderNumber } = await params;

  return (
    <Container className="py-10 md:py-14">
      <RequireAuth>
        <OrderConfirmation orderNumber={orderNumber} />
      </RequireAuth>
    </Container>
  );
}
