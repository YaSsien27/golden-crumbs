import Container from "@/components/layout/Container";
import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
  title: "Log in | Golden Crumbs",
};

// Only allow going back to a page on this site (e.g. "/checkout").
function safeRedirect(next) {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export default async function LoginPage({ searchParams }) {
  const { next } = await searchParams;

  return (
    <Container className="py-10 md:py-14">
      <AuthForm redirectTo={safeRedirect(next)} />
    </Container>
  );
}
