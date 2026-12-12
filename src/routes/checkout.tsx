import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { QrCode } from "lucide-react";
import { useStore } from "@/lib/store/cart";
import { estimateTotals, formatPrice } from "@/lib/pricing";
import { useServerFn } from "@tanstack/react-start";
import {ShopImage,useSettings} from '@/lib/commerce/context';
import { placeOrder } from "@/lib/services";
import { PageHeader } from "@/components/shop/Section";
import { CouponBox } from "@/components/shop/CouponBox";
import { TotalsRows } from "@/components/shop/OrderSummary";
import { Notice } from "@/components/shop/Notice";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},
    { title: "Checkout — YANA BOUTIQUE" }, { name: "description", content: "Complete your YANA BOUTIQUE order." },
    { property: "og:title", content: "Checkout — YANA BOUTIQUE" }, { property: "og:description", content: "Complete your order." }, { name: "robots", content: "noindex" },
  ] }),
  component: Checkout,
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email").max(255),
  address: z.string().trim().min(8, "Please enter your full address").max(500),
  city: z.string().trim().min(2, "Enter your city").max(80),
  state: z.string().trim().min(2, "Enter your state").max(80),
  pincode: z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code"),
  instructions: z.string().trim().max(300).optional(),
});
type Form = z.infer<typeof checkoutSchema>;

const fields: { k: keyof Form; label: string; type?: string | undefined; full?: boolean | undefined; area?: boolean | undefined; mode?: "numeric" | "tel" | "email" | undefined }[] = [
  { k: "fullName", label: "Full name", full: true },
  { k: "mobile", label: "Mobile number", mode: "tel" },
  { k: "email", label: "Email", type: "email", mode: "email" },
  { k: "address", label: "Full delivery address", full: true, area: true },
  { k: "city", label: "City" },
  { k: "state", label: "State" },
  { k: "pincode", label: "PIN code", mode: "numeric" },
  { k: "instructions", label: "Delivery instructions (optional)", full: true, area: true },
];

function Checkout() {
  const { lines,clear } = useStore();
  const settings=useSettings();
  const navigate=useNavigate();const orderFn=useServerFn(placeOrder);
  const [busy,setBusy]=useState(false);
  const [request,setRequest]=useState<{key:string;token:string}|null>(null);
  const [form, setForm] = useState<Partial<Form>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const t = estimateTotals(lines, coupon?.discount);

  if (!lines.length) return <><PageHeader title="Checkout" /><div className="container-luxe text-center"><p className="text-muted-foreground">Your bag is empty.</p><Button asChild variant="luxe" className="mt-6 rounded-none"><Link to="/shop">Continue Shopping</Link></Button></div></>;

  return (
    <>
      <PageHeader eyebrow="Secure checkout" title="Checkout" />
      <form noValidate className="container-luxe grid gap-10 lg:grid-cols-[1fr_400px]" onSubmit={async (e) => {
        e.preventDefault();
        const r = checkoutSchema.safeParse(form);
        if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message]))); return; }
        setErrors({});
        // Order number and payable amount are created on the server — never in the browser.
        if(busy)return;setBusy(true);const req=request??{key:crypto.randomUUID(),token:crypto.randomUUID()+crypto.randomUUID()};setRequest(req);
        try{const response=await orderFn({data:{customer:r.data,lines,key:req.key,token:req.token,coupon:coupon?.code}});const saved=response as {orderNo:string;total:number};localStorage.setItem(`yana.order.${saved.orderNo}`,req.token);clear();await navigate({to:'/order/$orderNo',params:{orderNo:saved.orderNo}});}catch(error){setResult(error instanceof Error?error.message:'Ordering is temporarily unavailable.');}finally{setBusy(false);}
      }}>
        <div className="space-y-10">
          <section>
            <div className="flex items-baseline justify-between"><h2 className="text-2xl">Delivery details</h2><Link to="/login" className="text-xs underline">Have an account? Sign in</Link></div>
            <p className="mt-1 text-sm text-muted-foreground">Keep your private order access code to view payment and delivery updates. Email and SMS notifications are not configured yet.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <label key={f.k} className={f.full ? "sm:col-span-2" : ""}>
                  <span className="mb-1 block text-xs text-muted-foreground">{f.label}</span>
                  {f.area ? <textarea rows={f.k === "address" ? 3 : 2} value={form[f.k] ?? ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} className="w-full border bg-card p-3 text-sm" aria-invalid={!!errors[f.k]} />
                    : <input type={f.type ?? "text"} inputMode={f.mode} value={form[f.k] ?? ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} className="h-11 w-full border bg-card px-3 text-sm" aria-invalid={!!errors[f.k]} />}
                  {errors[f.k] && <span className="mt-1 block text-xs text-destructive">{errors[f.k]}</span>}
                </label>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl">Payment</h2>
            <div className="mt-4 border border-gold/50 bg-card p-5">
              <p className="font-medium">UPI (scan QR code)</p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                <li>Place your order to receive your order number and exact payable amount.</li>
                <li>Scan the store's UPI QR code with any UPI app and pay that exact amount.</li>
                <li>Enter your UPI transaction / reference ID so we can verify your payment.</li>
              </ol>
              <div className="mt-4 w-full max-w-xs text-center text-xs text-muted-foreground">
                {settings.upi.qrImageUrl ? <ShopImage src={settings.upi.qrImageUrl} alt="Official YANA BOUTIQUE UPI QR code" className="h-auto w-full object-contain" /> : <span className="flex flex-col items-center gap-2 border border-dashed p-3"><QrCode className="h-8 w-8" />Ordering opens when the store configures its UPI QR</span>}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Your order stays “payment verification pending” until our team confirms the payment.</p>
            </div>
          </section>
        </div>
        <aside className="h-fit space-y-5 bg-card p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl">Your order</h2>
          <ul className="space-y-3">
            {lines.map((l, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <ShopImage src={l.image} alt="" className="h-16 w-13 object-cover" />
                <div className="flex-1"><p>{l.name}</p><p className="text-xs text-muted-foreground">{[l.colour, l.size, `Qty ${l.quantity}`].filter(Boolean).join(" · ")}</p></div>
                <p>{formatPrice(l.unitPrice * l.quantity)}</p>
              </li>
            ))}
          </ul>
          <CouponBox applied={coupon} onApply={setCoupon} />
          <TotalsRows t={t} />
          <Button disabled={busy} type="submit" variant="luxe" size="lg" className="w-full rounded-none">{busy?"Placing order…":"Place Order"}</Button>
          {result && <Notice>{result} Your bag is saved.</Notice>}
        </aside>
      </form>
    </>
  );
}
