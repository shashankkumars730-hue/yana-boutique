import { createFileRoute, Link } from "@tanstack/react-router";
import { SignInRequired } from "@/components/shop/AccountShell";

// Order details, invoice download and cancellation requests load from the customer's own records in Part 2.
export const Route = createFileRoute("/account/orders/$orderId")({
  component: () => {
    const { orderId } = Route.useParams();
    return (
      <div>
        <Link to="/account/orders" className="text-xs underline">← All orders</Link>
        <h1 className="mt-3 text-4xl">Order {orderId}</h1>
        <div className="mt-6"><SignInRequired what="this order, its invoice and cancellation options" /></div>
      </div>
    );
  },
});
