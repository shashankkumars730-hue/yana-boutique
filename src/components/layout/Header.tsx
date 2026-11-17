import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categoryTreeQuery } from "@/lib/catalog/queries";
import type { CategoryNode } from "@/lib/types";
import { useStore } from "@/lib/store/cart";
import { useSettings,useCustomer } from "@/lib/commerce/context";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";

const catLink = (n: CategoryNode) => ({ to: "/category/$" as const, params: { _splat: n.path.join("/") } });
const navCls = "text-[11px] tracking-[0.22em] uppercase hover:text-gold transition-colors";

function MegaMenu({ node }: { node: CategoryNode }) {
  return (
    <div className="group relative">
      <Link {...catLink(node)} className={`${navCls} flex items-center gap-1 py-6`}>{node.name}<ChevronDown className="h-3 w-3" /></Link>
      <div className="invisible absolute left-1/2 top-full z-40 -translate-x-1/2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="grid w-[640px] grid-cols-3 gap-6 border bg-popover p-8 shadow-xl">
          {node.children.map((c) => (
            <div key={c.id}>
              <Link {...catLink(c)} className="font-serif text-lg hover:text-gold">{c.name}</Link>
              {c.children.length > 0 && <ul className="mt-1 space-y-1">
                {c.children.map((g) => <li key={g.id}><Link {...catLink(g)} className="text-sm text-muted-foreground hover:text-foreground">{g.name}</Link></li>)}
              </ul>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileTree({ nodes, onNavigate, depth = 0 }: { nodes: CategoryNode[]; onNavigate: () => void; depth?: number | undefined }) {
  return (
    <ul className={depth ? "ml-3 border-l pl-3" : ""}>
      {nodes.map((n) => (
        <li key={n.id}>
          {n.children.length ? (
            <details>
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-serif text-lg">{n.name}<ChevronDown className="h-4 w-4" /></summary>
              <Link {...catLink(n)} onClick={onNavigate} className="ml-3 block py-2 text-sm text-gold">Shop all {n.name}</Link>
              <MobileTree nodes={n.children} onNavigate={onNavigate} depth={depth + 1} />
            </details>
          ) : <Link {...catLink(n)} onClick={onNavigate} className="block py-2.5 text-sm">{n.name}</Link>}
        </li>
      ))}
    </ul>
  );
}

export function Header() {
  const storeSettings=useSettings();const {user}=useCustomer();const qc=useQueryClient();const navigate=useNavigate();
  const { data: tree } = useSuspenseQuery(categoryTreeQuery());
  const { count, wishlist } = useStore();
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const icon = "relative grid h-10 w-10 place-items-center hover:text-gold transition-colors";
  return (
    <>
      <div className="bg-espresso py-2 text-center text-[10px] tracking-[0.25em] uppercase text-gold-soft md:text-[11px]">{storeSettings.announcement}</div>
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="container-luxe flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-1 lg:hidden">
            <Sheet open={menu} onOpenChange={setMenu}>
              <SheetTrigger className={icon} aria-label="Open menu"><Menu className="h-5 w-5" /></SheetTrigger>
              <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto bg-background">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="mb-4 flex justify-center"><Logo className="h-20 w-20" /></div>
                <Link to="/" onClick={() => setMenu(false)} className="block py-3 font-serif text-lg">Home</Link>
                <MobileTree nodes={tree} onNavigate={() => setMenu(false)} />
                <Link to="/shop" onClick={() => setMenu(false)} className="block py-3 font-serif text-lg">Shop All</Link>
                <div className="gold-rule my-4" />
                <Link to="/account" onClick={() => setMenu(false)} className="block py-2 text-sm">My Account</Link>
                <Link to="/track-order" onClick={() => setMenu(false)} className="block py-2 text-sm">Track Order</Link>
                <Link to="/about" onClick={() => setMenu(false)} className="block py-2 text-sm">About Us</Link>
              </SheetContent>
            </Sheet>
            <button className={icon} onClick={() => setSearch(true)} aria-label="Search"><Search className="h-5 w-5" /></button>
          </div>
          <Logo className="h-16 w-16" />
          <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex" aria-label="Main">
            <Link to="/" className={navCls}>Home</Link>
            {tree.map((n) => <MegaMenu key={n.id} node={n} />)}
            <Link to="/shop" className={navCls}>Shop All</Link>
          </nav>
          <div className="flex items-center">
            {user&&<Button variant="ghost" size="icon" aria-label="Sign out" onClick={async()=>{await qc.cancelQueries();qc.clear();await supabase.auth.signOut();await navigate({to:'/auth',replace:true});}}><LogOut className="h-4 w-4"/></Button>}
            <button className={`${icon} hidden lg:grid`} onClick={() => setSearch(true)} aria-label="Search"><Search className="h-5 w-5" /></button>
            <Link to="/account" className={`${icon} hidden sm:grid`} aria-label="My account"><User className="h-5 w-5" /></Link>
            <Link to="/wishlist" className={icon} aria-label={`Wishlist (${wishlist.length})`}>
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-gold" />}
            </Link>
            <Link to="/cart" className={icon} aria-label={`Cart (${count} items)`}>
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span className="absolute -right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-medium text-espresso">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
      <SearchDialog open={search} onOpenChange={setSearch} />
    </>
  );
}
