import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AuthCard, Field } from "@/components/shop/AccountShell";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/shop/Notice";
import { signIn } from "@/lib/services";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},{ title: "Sign in — YANA BOUTIQUE" }, { name: "description", content: "Sign in to your YANA BOUTIQUE account." }, { property: "og:title", content: "Sign in — YANA BOUTIQUE" }, { property: "og:description", content: "Sign in to your account." }] }),
  component: Login,
});
const schema = z.object({ email: z.string().trim().email("Enter a valid email"), password: z.string().min(6, "At least 6 characters") });

function Login() {
  const navigate=useNavigate();
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <AuthCard title="Welcome back" subtitle="Sign in to your account">
      <form noValidate className="space-y-4" onSubmit={async (e) => {
        e.preventDefault(); const r = schema.safeParse(f);
        if (!r.success) return setErr(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message])));
        setErr({}); const result=await signIn(r.data.email,r.data.password);setMsg(result.message);if(result.ok)await navigate({to:"/account"});
      }}>
        <Field label="Email" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} error={err["email"]} />
        <Field label="Password" type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} error={err["password"]} />
        <div className="text-right"><Link to="/forgot-password" className="text-xs underline">Forgot password?</Link></div>
        <Button type="submit" variant="luxe" size="lg" className="w-full rounded-none">Sign in</Button>
        {msg && <Notice>{msg}</Notice>}
        <p className="text-center text-sm">New here? <Link to="/register" className="underline">Create an account</Link></p>
      </form>
    </AuthCard>
  );
}
