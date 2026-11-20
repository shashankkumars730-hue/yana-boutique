import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AuthCard, Field } from "@/components/shop/AccountShell";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/shop/Notice";
import { signUp } from "@/lib/services";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},{ title: "Create account — YANA BOUTIQUE" }, { name: "description", content: "Create your YANA BOUTIQUE account." }, { property: "og:title", content: "Create account — YANA BOUTIQUE" }, { property: "og:description", content: "Create your account." }] }),
  component: Register,
});
const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(8, "At least 8 characters"),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Passwords don't match" });

function Register() {
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <AuthCard title="Create your account" subtitle="Save addresses, track orders and keep your wishlist">
      <form noValidate className="space-y-4" onSubmit={async (e) => {
        e.preventDefault(); const r = schema.safeParse(f);
        if (!r.success) return setErr(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message])));
        setErr({}); setMsg((await signUp(r.data.email, r.data.password, r.data.name)).message);
      }}>
        <Field label="Full name" autoComplete="name" value={f.name} onChange={set("name")} error={err["name"]} />
        <Field label="Email" type="email" autoComplete="email" value={f.email} onChange={set("email")} error={err["email"]} />
        <Field label="Password" type="password" autoComplete="new-password" value={f.password} onChange={set("password")} error={err["password"]} />
        <Field label="Confirm password" type="password" autoComplete="new-password" value={f.confirm} onChange={set("confirm")} error={err["confirm"]} />
        <Button type="submit" variant="luxe" size="lg" className="w-full rounded-none">Create account</Button>
        {msg && <Notice>{msg}</Notice>}
        <p className="text-center text-sm">Already have an account? <Link to="/login" className="underline">Sign in</Link></p>
      </form>
    </AuthCard>
  );
}
