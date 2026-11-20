import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { Logo } from "@/components/layout/Logo";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},{ title: "My Account — YANA BOUTIQUE" }, { name: "description", content: "Manage your YANA BOUTIQUE account." }, { property: "og:title", content: "My Account — YANA BOUTIQUE" }, { property: "og:description", content: "Manage your account." }, { name: "robots", content: "noindex" }] }),
  component: AccountLayout,
});

const links = [
  { to: "/account", label: "Dashboard" },
  { to: "/account/profile", label: "Personal information" },
  { to: "/account/addresses", label: "Saved addresses" },
  { to: "/account/orders", label: "My orders" },
  { to: "/returns", label: "Returns & refunds" },
  { to: "/wishlist", label: "Wishlist" },
] as const;

function AccountLayout() {
  return (
    <div className="container-luxe grid gap-10 py-12 md:grid-cols-[220px_1fr]">
      <aside>
        <Logo className="h-20 w-20" />
        <nav className="mt-6 flex gap-2 overflow-x-auto md:flex-col md:gap-0" aria-label="Account">
          {links.map((l) => (
            <Link key={l.to} to={l.to} activeOptions={{ exact: true }} activeProps={{ className: "text-gold border-gold" }}
              className="shrink-0 border-b border-transparent py-2 text-sm md:border-b-border">{l.label}</Link>
          ))}
        </nav>
      </aside>
      <div><Outlet /></div>
    </div>
  );
}
