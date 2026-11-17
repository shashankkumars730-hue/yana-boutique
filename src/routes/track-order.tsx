import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/shop/Section";
import { Field } from "@/components/shop/AccountShell";
import { Notice } from "@/components/shop/Notice";
import { Button } from "@/components/ui/button";
import { trackOrder } from "@/lib/services";

export const Route = createFileRoute("/track-order")({
  head: () => ({ meta: [{ title: "Track your order — YANA BOUTIQUE" }, { name: "description", content: "Track a YANA BOUTIQUE order with your order number." }, { property: "og:title", content: "Track your order — YANA BOUTIQUE" }, { property: "og:description", content: "Track your order." }] }),
  component: Track,
});

function Track() {
  const [no, setNo] = useState("");
  const [contact, setContact] = useState("");
  const [err, setErr] = useState<string>();
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <>
      <PageHeader eyebrow="Orders" title="Track your order" />
      <form noValidate className="container-luxe max-w-md space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        if (!/^[A-Z0-9-]{4,30}$/i.test(no.trim()) || contact.trim().length < 5) return setErr("Enter your order number and the email or mobile used at checkout.");
        setErr(undefined); setMsg((await trackOrder(no.trim(), contact.trim())).message);
      }}>
        <Field label="Order number" value={no} onChange={(e) => setNo(e.target.value)} placeholder="e.g. YB-10234" />
        <Field label="Email or mobile used at checkout" value={contact} onChange={(e) => setContact(e.target.value)} error={err} />
        <Button type="submit" variant="luxe" size="lg" className="w-full rounded-none">Track order</Button>
        {msg && <Notice>{msg}</Notice>}
      </form>
    </>
  );
}
