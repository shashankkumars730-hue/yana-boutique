import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { subscribeNewsletter } from "@/lib/services";
import { cn } from "@/lib/utils";

const schema = z.string().trim().email("Please enter a valid email address.").max(255);

export function Newsletter({ tone = "light" }: { tone?: "light" | "dark" | undefined }) {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "err" | "info"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const dark = tone === "dark";
  return (
    <form noValidate className="w-full" onSubmit={async (e) => {
      e.preventDefault();
      const r = schema.safeParse(email);
      if (!r.success) return setMsg({ kind: "err", text: r.error.issues[0]?.message ?? "Invalid value" });
      setBusy(true);
      const res = await subscribeNewsletter(r.data);
      setBusy(false);
      setMsg(res.ok ? { kind: "ok", text: res.message } : { kind: "info", text: res.message });
    }}>
      <div className={cn("flex border", dark ? "border-gold/40" : "border-foreground/25")}>
        <label htmlFor={`nl-${tone}`} className="sr-only">Email address</label>
        <input id={`nl-${tone}`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address"
          className={cn("min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none", dark ? "text-ivory placeholder:text-ivory/50" : "placeholder:text-muted-foreground")} />
        <Button type="submit" variant={dark ? "gold" : "luxe"} disabled={busy} className="h-auto rounded-none px-5">Subscribe</Button>
      </div>
      {msg && <p role="alert" className={cn("mt-2 text-xs", msg.kind === "err" ? "text-destructive" : dark ? "text-gold-soft" : "text-muted-foreground")}>{msg.text}</p>}
    </form>
  );
}
