import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { listProducts } from "@/lib/catalog/repository";
import { useStore } from "@/lib/store/cart";
import { PageHeader } from "@/components/shop/Section";
import { Price } from "@/components/shop/Price";
import { Button } from "@/components/ui/button";
import { ProductGridSkeleton } from "@/components/shop/ProductCard";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},
    { title: "Wishlist — YANA BOUTIQUE" }, { name: "description", content: "Your saved pieces at YANA BOUTIQUE." },
    { property: "og:title", content: "Wishlist — YANA BOUTIQUE" }, { property: "og:description", content: "Your saved pieces." }, { name: "robots", content: "noindex" },
  ] }),
  component: Wishlist,
});

function Wishlist() {
  const { wishlist, toggleWish, add } = useStore();
  const { data, isLoading } = useQuery({ queryKey: ["all-for-wishlist"], queryFn: () => listProducts({ pageSize: 500 }) });
  const items = (data?.items ?? []).filter((p) => wishlist.includes(p.id));
  return (
    <>
      <PageHeader eyebrow="Saved for later" title="Wishlist" />
      <div className="container-luxe">
        {isLoading ? <ProductGridSkeleton count={4} /> : items.length === 0 ? (
          <div className="py-20 text-center"><p className="text-muted-foreground">Your wishlist is empty.</p><Button asChild variant="luxe" size="lg" className="mt-6 rounded-none"><Link to="/shop">Discover pieces</Link></Button></div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
            {items.map((p) => (
              <div key={p.id}>
                <Link to="/product/$slug" params={{ slug: p.slug }}><img src={p.images[0].url} alt={p.images[0].alt} loading="lazy" className="aspect-[4/5] w-full object-cover" /></Link>
                <h3 className="mt-3 font-serif text-lg">{p.name}</h3>
                <Price price={p.price} compareAt={p.compareAtPrice} className="text-sm" />
                <div className="mt-3 flex flex-col gap-2">
                  {p.sizes?.length && p.sizes.length > 1
                    ? <Button asChild variant="luxe" size="sm" className="rounded-none"><Link to="/product/$slug" params={{ slug: p.slug }}>Choose size</Link></Button>
                    : <Button variant="luxe" size="sm" className="rounded-none" disabled={!p.inStock} onClick={() => { add(p, { size: p.sizes?.[0], colour: p.colours?.[0] }); toast.success("Added to your bag"); }}>Add to Bag</Button>}
                  <button onClick={() => toggleWish(p.id)} className="text-xs text-muted-foreground underline">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-10 text-xs text-muted-foreground">Your wishlist is saved on this device. It will follow you across devices once customer accounts go live.</p>
      </div>
    </>
  );
}
