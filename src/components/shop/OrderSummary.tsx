import { formatPrice } from "@/lib/pricing";

export function TotalsRows({ t }: { t: { subtotal: number; shipping: number; discount: number; total: number; freeShippingGap: number } }) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(t.subtotal)}</dd></div>
      <div className="flex justify-between"><dt>Shipping</dt><dd>{t.shipping === 0 ? "Free" : formatPrice(t.shipping)}</dd></div>
      {t.discount > 0 && <div className="flex justify-between text-success"><dt>Discount</dt><dd>−{formatPrice(t.discount)}</dd></div>}
      <div className="flex justify-between border-t pt-3 font-serif text-xl"><dt>Estimated total</dt><dd>{formatPrice(t.total)}</dd></div>
      {t.freeShippingGap > 0 && t.subtotal > 0 && <p className="text-xs text-muted-foreground">Add {formatPrice(t.freeShippingGap)} more for free shipping.</p>}
      <p className="text-xs text-muted-foreground">Final amount is confirmed by our system when you place the order.</p>
    </dl>
  );
}
