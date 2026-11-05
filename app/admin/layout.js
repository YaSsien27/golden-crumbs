import Container from "@/components/layout/Container";
import RequireAuth from "@/components/auth/RequireAuth";
import AdminOnly from "@/components/admin/AdminOnly";
import AdminNav from "@/components/admin/AdminNav";

// Every /admin page: must be logged in, must be the admin, shows the admin tabs.
export default function AdminLayout({ children }) {
  return (
    <Container className="py-8 md:py-10">
      <RequireAuth>
        <AdminOnly>
          <AdminNav />
          <div className="mt-6">{children}</div>
        </AdminOnly>
      </RequireAuth>
    </Container>
  );
}
