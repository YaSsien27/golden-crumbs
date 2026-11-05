import Container from "@/components/layout/Container";
import RequireAuth from "@/components/auth/RequireAuth";
import MyOrders from "@/components/orders/MyOrders";
import { PageTitle } from "@/components/ui/Headings";

export const metadata = {
  title: "My orders | Golden Crumbs",
};

export default function MyOrdersPage() {
  return (
    <Container className="py-10 md:py-14">
      <PageTitle>My orders</PageTitle>
      <div className="mt-6">
        <RequireAuth>
          <MyOrders />
        </RequireAuth>
      </div>
    </Container>
  );
}
