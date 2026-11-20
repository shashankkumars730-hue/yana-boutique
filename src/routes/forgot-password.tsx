import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AuthCard, Field } from "@/components/shop/AccountShell";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/shop/Notice";
import { requestPasswordReset } from "@/lib/services";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},{ title: "Reset password — YANA BOUTIQUE" }, { name: "description", content: "Reset your YANA BOUTIQUE password." }, { property: "og:title", content: "Reset password — YANA BOUTIQUE" }, { property: "og:description", content: "Reset your password." }] }),
  component: Forgot,
});

function Forgot() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string>();
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <AuthCard title="Forgot password?" subtitle="We'll email you a link to reset it">
      <form noValidate className="space-y-4" onSubmit={async (e) => {
        e.preventDefault(); const r = z.string().trim().email().safeParse(email);
        if (!r.success) return setErr("Enter a valid email");
        setErr(undefined); setMsg((await requestPasswordReset(r.data)).message);
      }}>
        <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={err} />
        <Button type="submit" variant="luxe" size="lg" className="w-full rounded-none">Send reset link</Button>
        {msg && <Notice>{msg}</Notice>}
        <p className="text-center text-sm"><Link to="/login" className="underline">Back to sign in</Link></p>
      </form>
    </AuthCard>
  );
}
