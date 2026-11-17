import { useState } from "react";
import { validateCoupon } from "@/lib/catalog/repository";
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";

export function CouponBox({ applied, onApply }: { applied: { code: string; discount: number } | null; onApply: (c: { code: string; discount: number } | null) => void }) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | null>(null);
  if (applied) return (
    <div className="flex items-center justify-between border border-gold/50 px-3 py-2 text-sm">
      <span>{applied.code} · −{formatPrice(applied.discount)}</span>
      <button onClick={() => onApply(null)} className="text-xs underline">Remove</button>
    </div>
  );
  return (
    <form onSubmit={async (e) => { e.preventDefault(); const r = await validateCoupon(code); if (r.ok) { onApply({ code: code.toUpperCase(), discount: r.discount }); setErr(null); } else setErr(r.message); }}>
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 30))} placeholder="Coupon code" aria-label="Coupon code" className="h-10 min-w-0 flex-1 border bg-transparent px-3 text-sm" />
        <Button type="submit" variant="hairline" className="h-10 rounded-none">Apply</Button>
      </div>
      {err && <p role="alert" className="mt-1.5 text-xs text-destructive">{err}</p>}
    </form>
  );
}
