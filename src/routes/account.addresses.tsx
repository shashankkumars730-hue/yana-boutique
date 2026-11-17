import { createFileRoute } from "@tanstack/react-router";
import { SignInRequired } from "@/components/shop/AccountShell";

export const Route = createFileRoute("/account/addresses")({
  component: () => (
    <div>
      <h1 className="text-4xl">Saved addresses</h1>
      <div className="mt-6"><SignInRequired what="your saved addresses" /></div>
    </div>
  ),
});
