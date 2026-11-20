import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Heart, Minus, Plus, Star, Truck } from "lucide-react";
import { toast } from "sonner";
import { productQuery } from "@/lib/catalog/queries";
import { checkPincode, getRelated } from "@/lib/catalog/repository";
import { useStore } from "@/lib/store/cart";
import { storeSettings } from "@/lib/store/settings";
import { formatPrice } from "@/lib/pricing";
import { publicReviews } from '@/lib/commerce/reviews.functions';
import { ShopImage } from '@/lib/commerce/context';
import { submitReview } from "@/lib/services";
import { Price } from "@/components/shop/Price";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { ProductGrid } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/shop/Section";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!data) throw notFound();
    return { product:data.product,related: await getRelated(data.product) };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Product unavailable — YANA BOUTIQUE" }, { name: "robots", content: "noindex" }] };
    const p=loaderData.product;const name=p.name;const desc=p.description.slice(0,160);const url=`/product/${params.slug}`;const image=p.images[0]?.url;
    return { meta: [
      { title: `${name} — YANA BOUTIQUE` },
      { name: "description", content: desc },
      { property: "og:title", content: `${name} — YANA BOUTIQUE` },
      { property: "og:description", content: desc },
      { property: "og:type", content: "product" },{name:"twitter:card",content:"summary_large_image"},{property:"og:url",content:url},...(image?.startsWith("https://")?[{property:"og:image",content:image},{name:"twitter:image",content:image}]:[]),
    ],links:[{rel:"canonical",href:url}],scripts:[{type:"application/ld+json",children:JSON.stringify({"@context":"https://schema.org","@type":"Product",name,description:p.description,sku:p.id,...(image?.startsWith("https://")?{image}:{}),offers:{"@type":"Offer",priceCurrency:"INR",price:p.price,availability:p.inStock?"https://schema.org/InStock":"https://schema.org/OutOfStock",url}})}] };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { related } = Route.useLoaderData();
  const { data } = useSuspenseQuery(productQuery(slug));
  if(!data)return null;
  const { product: p, trail } = data;
  const { add, toggleWish, isWished } = useStore();
  const navigate = useNavigate();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | undefined>(p.sizes?.length === 1 ? p.sizes[0] : undefined);
  const [colour, setColour] = useState<string | undefined>(p.colours?.[0]);
  const [qty, setQty] = useState(1);
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState<string | null>(null);
  const needsSize = !!p.sizes?.length;

  const addToCart = (buy = false) => {
    if (needsSize && !size) { toast.error("Please select a size"); return; }
    add(p, { size, colour, quantity: qty });
    if (buy) navigate({ to: "/checkout" }); else toast.success("Added to your bag");
  };

  return (
    <div className="container-luxe pt-8">
      <Breadcrumbs items={[...trail.map((t) => ({ label: t.name, path: t.path })), { label: p.name }]} />
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          {p.images.length > 1 && (
            <div className="flex gap-2 md:flex-col">
              {p.images.map((im, i) => (
                <button key={i} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`} className={cn("w-16 border-2 md:w-20", i === img ? "border-gold" : "border-transparent")}>
                  <ShopImage src={im.url} alt="" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <div className="flex-1 overflow-hidden bg-muted"><ShopImage src={(p.images[img] ?? p.images[0]).url} alt={p.images[0].alt} width={800} height={1000} className="aspect-[4/5] w-full object-cover" /></div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{trail.map((t) => t.name).join(" · ")}</p>
          <h1 className="mt-2 text-4xl leading-tight md:text-5xl">{p.name}</h1>
          <Price price={p.price} compareAt={p.compareAtPrice} className="mt-4 text-xl" />
          <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>
          <p className={cn("mt-3 text-sm", p.inStock ? "text-success" : "text-destructive")}>{p.inStock ? "In stock" : "Currently out of stock"}</p>

          {p.colours && p.colours.length > 0 && (
            <div className="mt-6"><p className="eyebrow mb-2 text-foreground">Colour: <span className="normal-case tracking-normal text-muted-foreground">{colour}</span></p>
              <div className="flex flex-wrap gap-2">{p.colours.map((c) => <button key={c} onClick={() => setColour(c)} aria-pressed={colour === c} className={cn("min-h-10 border px-4 text-sm", colour === c ? "border-foreground" : "border-border")}>{c}</button>)}</div>
            </div>
          )}
          {needsSize && (
            <div className="mt-6"><p className="eyebrow mb-2 text-foreground">{p.kind === "jewellery" ? "Size (inches)" : "Size"}</p>
              <div className="flex flex-wrap gap-2">{p.sizes!.map((s) => <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={cn("min-h-10 min-w-12 border px-3 text-sm", size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}>{s}</button>)}</div>
            </div>
          )}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 items-center border">
              <button className="grid h-full w-11 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus className="h-3.5 w-3.5" /></button>
              <span className="w-8 text-center" aria-live="polite">{qty}</span>
              <button className="grid h-full w-11 place-items-center" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity"><Plus className="h-3.5 w-3.5" /></button>
            </div>
            <button onClick={() => toggleWish(p.id)} aria-pressed={isWished(p.id)} className="grid h-12 w-12 place-items-center border" aria-label="Add to wishlist">
              <Heart className={cn("h-5 w-5", isWished(p.id) && "fill-gold text-gold")} />
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Button variant="hairline" size="lg" className="rounded-none" disabled={!p.inStock} onClick={() => addToCart()}>Add to Bag</Button>
            <Button variant="luxe" size="lg" className="rounded-none" disabled={!p.inStock} onClick={() => addToCart(true)}>Buy Now</Button>
          </div>

          <form className="mt-8 border p-4" onSubmit={async (e) => { e.preventDefault(); setPinMsg((await checkPincode(pin)).message); }}>
            <p className="flex items-center gap-2 text-sm font-medium"><Truck className="h-4 w-4 text-gold" />Check delivery</p>
            <div className="mt-3 flex gap-2">
              <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="Enter PIN code" aria-label="PIN code" className="h-10 flex-1 border bg-transparent px-3 text-sm" />
              <Button type="submit" variant="hairline" className="h-10 rounded-none">Check</Button>
            </div>
            {pinMsg && <p className="mt-2 text-xs text-muted-foreground">{pinMsg}</p>}
            <p className="mt-2 text-xs text-muted-foreground">Free shipping on orders above {formatPrice(storeSettings.shipping.freeAbove)}.</p>
          </form>

          <Accordion type="multiple" defaultValue={["desc"]} className="mt-6">
            <AccordionItem value="desc"><AccordionTrigger className="font-serif text-lg">Description</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed">{p.description}</AccordionContent></AccordionItem>
            {p.material && <AccordionItem value="mat"><AccordionTrigger className="font-serif text-lg">Material & Care</AccordionTrigger><AccordionContent className="text-muted-foreground">Material: {p.material}</AccordionContent></AccordionItem>}
            <AccordionItem value="ship"><AccordionTrigger className="font-serif text-lg">Shipping & Returns</AccordionTrigger><AccordionContent className="text-muted-foreground">See our <Link to="/shipping-policy" className="underline">shipping policy</Link> and <Link to="/refund-policy" className="underline">return policy</Link>.</AccordionContent></AccordionItem>
          </Accordion>
        </div>
      </div>

      <Reviews productId={p.id} rating={p.rating} />
      {related.length > 0 && <section className="mt-20"><SectionHeading eyebrow="You may also like" title="Related Pieces" /><ProductGrid products={related} /></section>}
    </div>
  );
}

function Reviews({ productId, rating }: { productId: string; rating?: { average: number; count: number } | undefined }) {
  const {data:approved=[]}=useQuery({queryKey:['reviews',productId],queryFn:()=>publicReviews({data:productId})});
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <section className="mt-20 grid gap-10 border-t pt-12 md:grid-cols-[1fr_1.2fr]">
      <div>
        <h2 className="text-3xl">Reviews</h2>
        <p className="mt-2 text-sm text-muted-foreground">{rating && rating.count ? `${rating.average.toFixed(1)} out of 5 · ${rating.count} reviews` : "No reviews yet. Verified buyers can share their experience."}</p>
      {approved.map(r=><div key={r.id} className="mt-4 border-t pt-4 text-sm"><p>{r.rating} / 5 · Verified purchase</p><p className="mt-2">{r.body}</p></div>)}
      </div>
      <form className="space-y-3" onSubmit={async (e) => {
        e.preventDefault();
        if (!stars) return setMsg("Please choose a rating.");
        if (text.trim().length < 10) return setMsg("Please write at least 10 characters.");
        setMsg((await submitReview({ productId, rating:stars, text })).message);
      }}>
        <p className="eyebrow text-foreground">Write a review</p>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={stars === n} aria-label={`${n} star`} onClick={() => setStars(n)}><Star className={cn("h-6 w-6", n <= stars ? "fill-gold text-gold" : "text-border")} /></button>)}
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 1000))} rows={4} placeholder="How did it look, fit and feel?" aria-label="Review" className="w-full border bg-transparent p-3 text-sm" />
        <Button type="submit" variant="luxe" className="rounded-none">Submit review</Button>
        {msg && <p className="text-xs text-muted-foreground">{msg}</p>}
      </form>
    </section>
  );
}
