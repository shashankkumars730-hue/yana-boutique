import { createFileRoute } from "@tanstack/react-router";
import { SignInRequired } from "@/components/shop/AccountShell";

export const Route = createFileRoute("/account/")({
  component: () => (
    <div>
      <h1 className="text-4xl">Dashboard</h1>
      <div className="mt-6"><SignInRequired what="your dashboard" /></div>
    </div>
  ),
});
