import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useStore } from "@/lib/store/cart";
import { estimateTotals, formatPrice } from "@/lib/pricing";
import { PageHeader } from "@/components/shop/Section";
import { CouponBox } from "@/components/shop/CouponBox";
import { TotalsRows } from "@/components/shop/OrderSummary";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},
    { title: "Your Bag — YANA BOUTIQUE" }, { name: "description", content: "Review the items in your bag." },
    { property: "og:title", content: "Your Bag — YANA BOUTIQUE" }, { property: "og:description", content: "Review the items in your bag." }, { name: "robots", content: "noindex" },
  ] }),
  component: Cart,
});

function Cart() {
  const { lines, update, remove } = useStore();
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null);
  const t = estimateTotals(lines, coupon?.discount);
  if (!lines.length) return (
    <><PageHeader title="Your Bag" /><div className="container-luxe py-16 text-center"><p className="text-muted-foreground">Your bag is empty.</p><Button asChild variant="luxe" size="lg" className="mt-6 rounded-none"><Link to="/shop">Continue Shopping</Link></Button></div></>
  );
  return (
    <>
      <PageHeader title="Your Bag" />
      <div className="container-luxe grid gap-10 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y border-y">
          {lines.map((l, i) => (
            <li key={i} className="flex gap-4 py-5">
              <Link to="/product/$slug" params={{ slug: l.slug }} className="w-24 shrink-0 md:w-28"><img src={l.image} alt={l.name} className="aspect-[4/5] w-full object-cover" loading="lazy" /></Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <Link to="/product/$slug" params={{ slug: l.slug }} className="font-serif text-lg leading-snug">{l.name}</Link>
                  <button onClick={() => remove(i)} aria-label={`Remove ${l.name}`} className="h-8 w-8 shrink-0"><X className="mx-auto h-4 w-4" /></button>
                </div>
                <p className="text-xs text-muted-foreground">{[l.colour, l.size && `Size ${l.size}`].filter(Boolean).join(" · ")}</p>
                <p className="mt-1 text-sm">{formatPrice(l.unitPrice)}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex h-10 items-center border">
                    <button className="grid h-full w-10 place-items-center" onClick={() => update(i, l.quantity - 1)} aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                    <span className="w-6 text-center text-sm">{l.quantity}</span>
                    <button className="grid h-full w-10 place-items-center" onClick={() => update(i, l.quantity + 1)} aria-label="Increase"><Plus className="h-3 w-3" /></button>
                  </div>
                  <p className="font-medium">{formatPrice(l.unitPrice * l.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="h-fit space-y-5 bg-card p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl">Order Summary</h2>
          <CouponBox applied={coupon} onApply={setCoupon} />
          <TotalsRows t={t} />
          <Button asChild variant="luxe" size="lg" className="w-full rounded-none"><Link to="/checkout">Proceed to Checkout</Link></Button>
          <Link to="/shop" className="block text-center text-xs tracking-[0.15em] uppercase underline">Continue Shopping</Link>
        </aside>
      </div>
    </>
  );
}
