import { createFileRoute } from "@tanstack/react-router";
import { SignInRequired } from "@/components/shop/AccountShell";

export const Route = createFileRoute("/account/orders")({
  component: () => (
    <div>
      <h1 className="text-4xl">My orders</h1>
      <div className="mt-6"><SignInRequired what="your orders and invoices" /></div>
    </div>
  ),
});
