import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/shop/Section";
import { Field } from "@/components/shop/AccountShell";
import { Notice } from "@/components/shop/Notice";
import { Button } from "@/components/ui/button";
import { submitReturn } from "@/lib/services";

export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [{ title: "Returns & refunds — YANA BOUTIQUE" }, { name: "description", content: "Request a return or check refund status." }, { property: "og:title", content: "Returns & refunds — YANA BOUTIQUE" }, { property: "og:description", content: "Request a return." }] }),
  component: Returns,
});

const REASONS = ["Size doesn't fit", "Damaged or defective", "Wrong item received", "Not as described", "Other"];

function Returns() {
  const [f, setF] = useState({ order: "", reason: "", details: "" });
  const [err, setErr] = useState<string>();
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <>
      <PageHeader eyebrow="Help" title="Returns & refunds" />
      <div className="container-luxe grid gap-12 md:grid-cols-2">
        <form noValidate className="space-y-4" onSubmit={async (e) => {
          e.preventDefault();
          if (!f.order.trim() || !f.reason) return setErr("Please select your order and a reason.");
          setErr(undefined); setMsg((await submitReturn(f)).message);
        }}>
          <h2 className="text-2xl">Request a return</h2>
          <Field label="Order number" value={f.order} onChange={(e) => setF({ ...f, order: e.target.value })} />
          <label className="block"><span className="mb-1 block text-xs text-muted-foreground">Reason</span>
            <select value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })} className="h-11 w-full border bg-background px-3 text-sm">
              <option value="">Select a reason</option>{REASONS.map((r) => <option key={r}>{r}</option>)}
            </select></label>
          <label className="block"><span className="mb-1 block text-xs text-muted-foreground">Details (optional)</span>
            <textarea rows={3} value={f.details} onChange={(e) => setF({ ...f, details: e.target.value.slice(0, 500) })} className="w-full border bg-background p-3 text-sm" /></label>
          {err && <p className="text-xs text-destructive">{err}</p>}
          <Button type="submit" variant="luxe" size="lg" className="rounded-none">Submit request</Button>
          {msg && <Notice>{msg}</Notice>}
        </form>
        <div>
          <h2 className="text-2xl">Your return history</h2>
          <p className="mt-3 text-sm text-muted-foreground">Sign in to see the status of your returns and refunds.</p>
          <Button asChild variant="hairline" className="mt-4 rounded-none"><Link to="/login">Sign in</Link></Button>
          <p className="mt-6 text-sm text-muted-foreground">Read our <Link to="/refund-policy" className="underline">return & refund policy</Link>.</p>
        </div>
      </div>
    </>
  );
}
