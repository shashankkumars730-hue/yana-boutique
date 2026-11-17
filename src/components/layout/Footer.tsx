import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categoryTreeQuery } from "@/lib/catalog/queries";
import { useSettings } from "@/lib/commerce/context";
import { Newsletter } from "@/components/shop/Newsletter";
import { Logo } from "./Logo";

const h = "mb-4 text-[11px] tracking-[0.25em] uppercase text-gold";
const a = "block py-1 text-sm text-ivory/75 hover:text-gold-soft transition-colors";

export function Footer() {
  const storeSettings=useSettings();
  const { data: tree } = useSuspenseQuery(categoryTreeQuery());
  return (
    <footer className="mt-24 bg-espresso text-ivory">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo className="h-28 w-28" />
          <p className="mt-4 max-w-sm font-serif text-xl text-ivory/90">Clothing & jewellery, chosen with love for every celebration.</p>
          <div className="mt-6 max-w-sm"><p className={h}>Join our circle</p><Newsletter tone="dark" /></div>
        </div>
        <div>
          <p className={h}>Shop</p>
          <Link to="/shop" className={a}>Shop All</Link>
          <Link to="/search" search={{ q: "new" }} className={a}>New Arrivals</Link>
          <Link to="/wishlist" className={a}>Wishlist</Link>
          <Link to="/track-order" className={a}>Track Order</Link>
          <Link to="/returns" className={a}>Returns</Link>
        </div>
        {tree.map((top) => (
          <div key={top.id}>
            <p className={h}>{top.name}</p>
            {top.children.slice(0, 7).map((c) => <Link key={c.id} to="/category/$" params={{ _splat: c.path.join("/") }} className={a}>{c.name}</Link>)}
          </div>
        ))}
      </div>
      <div className="container-luxe grid gap-8 border-t border-gold/20 py-10 md:grid-cols-3">
        <section><h2 className={h}>Head Office</h2><p className="text-sm leading-7 text-ivory/75">{storeSettings.contact.headOffice}</p></section>
        <section><h2 className={h}>Branch Office</h2><p className="text-sm leading-7 text-ivory/75">{storeSettings.contact.branchOffice}</p></section>
        <section><h2 className={h}>Customer Support</h2><a className={a} href={`tel:+91${storeSettings.contact.phone}`}>{storeSettings.contact.phone}</a><a className={a} href={`tel:+91${storeSettings.contact.alternatePhone}`}>{storeSettings.contact.alternatePhone}</a><a className={`${a} break-all`} href={`mailto:${storeSettings.contact.email}`}>{storeSettings.contact.email}</a><a className={a} href={`https://wa.me/91${storeSettings.contact.phone}`} target="_blank" rel="noreferrer">WhatsApp support →</a></section>
      </div>
      <div className="border-t border-gold/20">
        <div className="container-luxe flex flex-col gap-3 py-6 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {storeSettings.name}. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-1" aria-label="Policies">
            <Link to="/admin" className="hover:text-gold-soft">Store administration</Link>
            <Link to="/about" className="hover:text-gold-soft">About Us</Link>
            <Link to="/privacy-policy" className="hover:text-gold-soft">Privacy</Link>
            <Link to="/terms" className="hover:text-gold-soft">Terms</Link>
            <Link to="/shipping-policy" className="hover:text-gold-soft">Shipping</Link>
            <Link to="/refund-policy" className="hover:text-gold-soft">Returns & Refunds</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
