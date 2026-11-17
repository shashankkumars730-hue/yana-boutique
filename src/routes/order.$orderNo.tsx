import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/layout/Logo";
import { Notice } from "@/components/shop/Notice";
import { OrderTimeline } from "@/components/shop/OrderStatus";
import { Button } from "@/components/ui/button";

// Order confirmation. In Part 2 this loads the real order (items, invoice, tax
// breakdown, payment status) from the server; nothing here is invented.
export const Route = createFileRoute("/order/$orderNo")({
  head: () => ({ meta: [{ title: "Order confirmation — YANA BOUTIQUE" }, { name: "description", content: "Your YANA BOUTIQUE order." }, { property: "og:title", content: "Order — YANA BOUTIQUE" }, { property: "og:description", content: "Your order." }, { name: "robots", content: "noindex" }] }),
  component: OrderPage,
});

function OrderPage() {
  const { orderNo } = Route.useParams();
  return (
    <div className="container-luxe max-w-2xl py-14 text-center">
      <div className="flex justify-center"><Logo className="h-28 w-28" /></div>
      <p className="eyebrow mt-6">Order</p>
      <h1 className="mt-2 text-4xl">{orderNo}</h1>
      <div className="mt-8 text-left"><OrderTimeline status="payment_pending" /></div>
      <div className="mt-8 text-left"><Notice>We couldn't load the details for this order yet. Order details, your invoice and payment status will appear here once confirmed by our system.</Notice></div>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild variant="luxe" className="rounded-none"><Link to="/track-order">Track order</Link></Button>
        <Button asChild variant="hairline" className="rounded-none"><Link to="/shop">Continue shopping</Link></Button>
      </div>
    </div>
  );
}
