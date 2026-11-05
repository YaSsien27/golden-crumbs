import Link from "next/link";
import PageMessage from "@/components/ui/PageMessage";
import { buttonClass } from "@/components/ui/buttonClass";

export default function EmptyCart() {
  return (
    <PageMessage>
      <p>Your cart is empty. Browse sweets to get started.</p>
      <Link href="/menu" className={buttonClass({ className: "mt-4" })}>
        Browse sweets
      </Link>
    </PageMessage>
  );
}
