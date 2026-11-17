import { createFileRoute } from "@tanstack/react-router";
import { SignInRequired } from "@/components/shop/AccountShell";

export const Route = createFileRoute("/account/profile")({
  component: () => (
    <div>
      <h1 className="text-4xl">Personal information</h1>
      <div className="mt-6"><SignInRequired what="your personal information" /></div>
    </div>
  ),
});
