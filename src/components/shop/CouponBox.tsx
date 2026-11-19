import { useState } from "react";
import {checkCoupon} from '@/lib/commerce/orders.functions';
import {useStore} from '@/lib/store/cart';
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";

export function CouponBox({ applied, onApply }: { applied: { code: string; discount: number } | null; onApply: (c: { code: string; discount: number } | null) => void }) {
  const {lines}=useStore();
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | null>(null);
  if (applied) return (
    <div className="flex items-center justify-between border border-gold/50 px-3 py-2 text-sm">
      <span>{applied.code} · −{formatPrice(applied.discount)}</span>
      <Button type="button" variant="ghost" onClick={() => onApply(null)}>Remove</Button>
    </div>
  );
  return (
    <div>
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 30))} placeholder="Coupon code" aria-label="Coupon code" className="h-10 min-w-0 flex-1 border bg-transparent px-3 text-sm" />
        <Button type="button" onClick={async()=>{try{const r=await checkCoupon({data:{code,lines}});onApply({code,discount:r.discount});setErr(null)}catch(e){setErr(e instanceof Error?e.message:"Sign in to use coupons")}}} variant="hairline" className="h-10 rounded-none">Apply</Button>
      </div>
      {err && <p role="alert" className="mt-1.5 text-xs text-destructive">{err}</p>}
    </div>
  );
}
