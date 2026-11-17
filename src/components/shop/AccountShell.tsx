import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import { Notice } from "./Notice";

export function AuthCard({ title, subtitle, children }: { title: string; subtitle?: string | undefined; children: ReactNode }) {
  return (
    <div className="container-luxe flex justify-center py-14">
      <div className="w-full max-w-md border bg-card p-8">
        <div className="flex justify-center"><Logo className="h-24 w-24" /></div>
        <h1 className="mt-4 text-center text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-center text-sm text-muted-foreground">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

/** Shown on private account pages until customer sign-in is connected. */
export function SignInRequired({ what }: { what: string }) {
  return (
    <div className="space-y-5">
      <Notice>Please sign in to see {what}. You'll only ever see your own details and orders.</Notice>
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="luxe" className="rounded-none"><Link to="/login">Sign in</Link></Button>
        <Button asChild variant="hairline" className="rounded-none"><Link to="/register">Create account</Link></Button>
        <Button asChild variant="link"><Link to="/track-order">Track a guest order</Link></Button>
      </div>
    </div>
  );
}

export function Field({ label, error, ...props }: { label: string; error?: string | undefined } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-muted-foreground">{label}</span>
      <input {...props} className="h-11 w-full border bg-background px-3 text-sm" aria-invalid={!!error} />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
