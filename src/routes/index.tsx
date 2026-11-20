import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery,useQuery } from "@tanstack/react-query";
import { categoryTreeQuery, productsQuery } from "@/lib/catalog/queries";
import {readContent} from '@/lib/commerce/catalog.functions';
import {ShopImage} from '@/lib/commerce/context';
import { media } from "@/lib/commerce/media";
import { ProductGrid } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/shop/Section";
import { Newsletter } from "@/components/shop/Newsletter";
import { Button } from "@/components/ui/button";
import type { ProductQuery } from "@/lib/types";

const q = (x: ProductQuery) => productsQuery(x);
const newQ: ProductQuery = { tag: "new", pageSize: 4, sort: "newest" };
const bestQ: ProductQuery = { tag: "bestseller", pageSize: 4, sort: "bestsellers" };
const trendQ: ProductQuery = { tag: "trending", pageSize: 4, sort: "popularity" };
const featQ: ProductQuery = { tag: "featured", pageSize: 4, sort: "popularity" };

export const Route = createFileRoute("/")({
  head: () => ({
    links:[{rel:"canonical",href:"/"}],
    meta: [
      { title: "YANA BOUTIQUE — Sarees, Suits, Lehengas & Jewellery" },
      { name: "description", content: "Discover handpicked sarees, suits, lehengas, kurtis and statement jewellery at YANA BOUTIQUE." },
      { property: "og:title", content: "YANA BOUTIQUE — Clothing & Jewellery" },
      { property: "og:description", content: "Handpicked sarees, suits, lehengas and statement jewellery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => Promise.all([newQ, bestQ, trendQ, featQ].map((x) => queryClient.ensureQueryData(q(x)))),
  component: Home,
});

function Home() {
 const {data:content}=useQuery({queryKey:['store-content'],queryFn:()=>readContent()});const hero=content?.home.find(s=>s.id==='hero');const heroData=hero?.content as {image?:string;text?:string}|undefined;const hidden=(id:string)=>content?.home.find(s=>s.id===id)?.visible===false;

  const { data: tree } = useSuspenseQuery(categoryTreeQuery());
  const clothing = tree.find((t) => t.slug === "clothing");
  const jewellery = tree.find((t) => t.slug === "jewellery");
  const { data: newA } = useSuspenseQuery(q(newQ));
  const { data: best } = useSuspenseQuery(q(bestQ));
  const { data: trend } = useSuspenseQuery(q(trendQ));
  const { data: feat } = useSuspenseQuery(q(featQ));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary">
        <ShopImage src={heroData?.image??media['hero']} alt="Model in a rose-gold Banarasi silk saree" width={1600} height={1008} fetchPriority="high"
          className="h-[78vh] min-h-[520px] w-full object-cover object-[70%_center] md:h-[86vh]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent md:via-background/30" />
        <div className="container-luxe absolute inset-0 flex items-center">
          <div className="max-w-lg">
            <p className="eyebrow text-foreground/70">The Festive Edit</p>
            <h1 className="mt-4 text-5xl leading-[1.05] md:text-7xl">{hero?.title??<>Grace, woven<br /><em className="text-gold">in every thread</em></>}</h1>
            <p className="mt-5 max-w-sm text-foreground/75">{heroData?.text??"Handpicked sarees, suits and jewellery for the moments you'll remember."}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="luxe" size="lg"><Link to="/shop">Shop Now</Link></Button>
            </div>
            <div className="mt-6 flex gap-6 text-[11px] tracking-[0.22em] uppercase">
              <Link to="/category/$" params={{ _splat: "clothing" }} className="border-b border-foreground/50 pb-0.5 hover:text-gold">Clothing</Link>
              <Link to="/category/$" params={{ _splat: "jewellery" }} className="border-b border-foreground/50 pb-0.5 hover:text-gold">Jewellery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by category */}
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="Explore" title="Shop by Category" />
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {[clothing, jewellery].filter((c): c is NonNullable<typeof c> => !!c).map((c) => (
            <Link key={c.id} to="/category/$" params={{ _splat: c.slug }} className="group relative block overflow-hidden">
              <ShopImage src={c.image} alt={c.name} loading="lazy" width={800} height={1008} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:aspect-[5/6]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 to-transparent p-8 text-ivory">
                <h3 className="text-4xl">{c.name}</h3>
                <p className="mt-2 text-[11px] tracking-[0.25em] uppercase text-gold-soft">Discover the collection →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Subcategory rails */}
      {[clothing, jewellery].filter((c): c is NonNullable<typeof c> => !!c).map((top) => (
        <section key={top.id} className="container-luxe pb-16">
          <SectionHeading eyebrow={top.name} title={`The ${top.name} Collection`} />
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 lg:grid-cols-8">
            {top.children.map((c) => (
              <Link key={c.id} to="/category/$" params={{ _splat: c.path.join("/") }} className="group w-28 shrink-0 snap-start text-center md:w-auto">
                <div className="mx-auto aspect-square w-full overflow-hidden rounded-full border border-gold/40 bg-muted p-1">
                  <ShopImage src={c.image ?? top.image} alt="" loading="lazy" className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-3 text-sm">{c.name}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {!hidden('new')&&<section className="container-luxe py-12"><SectionHeading eyebrow="Just in" title="New Arrivals" action={{ label: "View all", tag: "new" }} /><ProductGrid products={newA.items} /></section>}

      {/* Promo */}
      <section className="my-16 bg-espresso text-ivory">
        <div className="container-luxe grid items-center gap-10 py-16 md:grid-cols-2">
          <ShopImage src={media['lehenga']} alt="Bridal lehenga with kundan jewellery" loading="lazy" width={800} height={1008} className="aspect-[4/5] w-full object-cover md:max-h-[560px]" />
          <div>
            <p className="eyebrow text-gold">The Bridal Story</p>
            <h2 className="mt-3 text-4xl md:text-5xl">For the bride who<br />wants it all</h2>
            <p className="mt-4 max-w-md text-ivory/75">Velvet lehengas, kundan chokers and heirloom-inspired sets — chosen to be worn, loved and remembered.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg"><Link to="/category/$" params={{ _splat: "clothing/lehengas" }}>Shop Lehengas</Link></Button>
              <Button asChild variant="hairline" size="lg" className="border-ivory/40 text-ivory hover:bg-ivory hover:text-espresso"><Link to="/category/$" params={{ _splat: "jewellery/bridal-jewellery" }}>Bridal Jewellery</Link></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-12"><SectionHeading eyebrow="Most loved" title="Best Sellers" action={{ label: "View all", tag: "bestseller" }} /><ProductGrid products={best.items} /></section>

      {content?.home.filter(s=>s.id!=='hero'&&s.visible).map(s=>{const v=s.content as {image?:string;text?:string};return <section key={s.id} className="container-luxe py-10"><h2 className="text-4xl">{s.title}</h2>{v.text&&<p className="mt-4">{v.text}</p>}{v.image&&<ShopImage src={v.image} alt={s.title} className="mt-5 max-h-96 w-full object-cover"/>}</section>})}
      {/* Featured collections */}
      <section className="container-luxe py-12">
        <SectionHeading eyebrow="Curated" title="Featured Collections" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { img: media['kurti'], title: "Everyday Kurtis", path: "clothing/kurtis" },
            { img: media['earrings'], title: "Temple Jhumkas", path: "jewellery/earrings/jhumkas" },
            { img: media['coord'], title: "Easy Co-ords", path: "clothing/co-ord-sets" },
          ].map((f) => (
            <Link key={f.path} to="/category/$" params={{ _splat: f.path }} className="group relative block overflow-hidden">
              <ShopImage src={f.img} alt={f.title} loading="lazy" width={800} height={1008} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-x-4 bottom-4 bg-background/90 p-4 text-center">
                <h3 className="text-2xl">{f.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-luxe py-12"><SectionHeading eyebrow="Right now" title="Trending" action={{ label: "View all", tag: "trending" }} /><ProductGrid products={trend.items} /></section>
      <section className="container-luxe py-12"><SectionHeading eyebrow="Editor's picks" title="Featured Pieces" action={{ label: "View all", tag: "featured" }} /><ProductGrid products={feat.items} /></section>

      {/* Newsletter */}
      <section className="container-luxe py-16">
        <div className="mx-auto max-w-2xl border border-gold/40 bg-card px-6 py-12 text-center">
          <p className="eyebrow">Newsletter</p>
          <h2 className="mt-3 text-3xl md:text-4xl">First look at every new drop</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">Be the first to hear about new arrivals and offers.</p>
          <div className="mx-auto mt-6 max-w-md"><Newsletter /></div>
        </div>
      </section>
    </>
  );
}
