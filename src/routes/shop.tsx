import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categoryTreeQuery, productsQuery } from "@/lib/catalog/queries";
import { parseListSearch, toProductQuery } from "@/lib/catalog/search-params";
import { getCategoryIdsForPath } from "@/lib/catalog/repository";
import { ProductListing } from "@/components/shop/ProductListing";
import { PageHeader } from "@/components/shop/Section";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop")({
  validateSearch: parseListSearch,
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    const ids = deps.cat ? await getCategoryIdsForPath(deps.cat.split("/")) : undefined;
    const q = toProductQuery(deps, ids);
    await context.queryClient.ensureQueryData(productsQuery(q));
    return { q };
  },
  head: () => ({
    meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},
      { title: "Shop All — YANA BOUTIQUE" },
      { name: "description", content: "Browse every saree, suit, lehenga and jewellery piece at YANA BOUTIQUE." },
      { property: "og:title", content: "Shop All — YANA BOUTIQUE" },
      { property: "og:description", content: "Browse the full YANA BOUTIQUE collection." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { q } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(productsQuery(q));
  const { data: tree } = useSuspenseQuery(categoryTreeQuery());
  const setSearch = (patch: object) => navigate({ search: (p) => ({ ...p, ...patch }), resetScroll: false });
  const top = search.cat?.split("/")[0];
  const topNode = tree.find((t) => t.slug === top);
  const chip = (on: boolean) => cn("min-h-9 border px-3 text-xs", on ? "border-foreground bg-foreground text-background" : "hover:border-foreground");
  const title = search.tag === "new" ? "New Arrivals" : search.tag === "bestseller" ? "Best Sellers" : search.tag === "trending" ? "Trending" : search.tag === "featured" ? "Featured" : "Shop All";
  return (
    <>
      <PageHeader title={title}><Breadcrumbs items={[{ label: title }]} /></PageHeader>
      <ProductListing data={data} search={search} setSearch={setSearch} extraFilters={
        <>
          <fieldset className="border-b pb-5">
            <legend className="eyebrow mb-3 text-foreground">Category</legend>
            <div className="flex flex-wrap gap-2">
              <button className={chip(!top)} onClick={() => setSearch({ cat: undefined, page: undefined })}>All</button>
              {tree.map((t) => <button key={t.id} className={chip(top === t.slug)} onClick={() => setSearch({ cat: t.slug, page: undefined })}>{t.name}</button>)}
            </div>
          </fieldset>
          {topNode && (
            <fieldset className="border-b py-5">
              <legend className="eyebrow mb-3 text-foreground">Subcategory</legend>
              <div className="flex flex-wrap gap-2">
                {topNode.children.map((c) => <button key={c.id} className={chip(search.cat === c.path.join("/"))} onClick={() => setSearch({ cat: c.path.join("/"), page: undefined })}>{c.name}</button>)}
              </div>
              <Link to="/category/$" params={{ _splat: topNode.slug }} className="mt-3 inline-block text-xs text-gold">Open {topNode.name} page →</Link>
            </fieldset>
          )}
        </>
      } />
    </>
  );
}
