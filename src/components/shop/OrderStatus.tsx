import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export const STATUS_LABEL: Record<OrderStatus, string> = {
  payment_pending: "Payment verification pending", confirmed: "Confirmed", processing: "Processing", shipped: "Shipped", delivered: "Delivered",
  cancelled: "Cancelled", return_requested: "Return requested", returned: "Returned",
};
const FLOW: OrderStatus[] = ["payment_pending", "confirmed", "processing", "shipped", "delivered"];

export function OrderTimeline({ status }: { status: OrderStatus }) {
  const idx = FLOW.indexOf(status);
  if (idx < 0) return <p className="inline-block border px-3 py-1 text-sm">{STATUS_LABEL[status]}</p>;
  return (
    <ol className="grid grid-cols-5 gap-2">
      {FLOW.map((s, i) => (
        <li key={s} className="text-center">
          <div className={cn("mx-auto h-1.5 w-full", i <= idx ? "bg-gold" : "bg-border")} />
          <p className={cn("mt-2 text-[11px] leading-tight", i <= idx ? "text-foreground" : "text-muted-foreground")}>{STATUS_LABEL[s]}</p>
        </li>
      ))}
    </ol>
  );
}
