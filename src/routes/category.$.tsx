import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { productsQuery } from "@/lib/catalog/queries";
import { flatten, getCategoryByPath } from "@/lib/catalog/repository";
import { parseListSearch, toProductQuery } from "@/lib/catalog/search-params";
import { ProductListing } from "@/components/shop/ProductListing";
import { PageHeader } from "@/components/shop/Section";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";

// Splat route: /category/clothing/sarees/banarasi-sarees — supports any nesting depth.
export const Route = createFileRoute("/category/$")({
  validateSearch: parseListSearch,
  loaderDeps: ({ search }) => search,
  loader: async ({ params, context, deps }) => {
    const found = await getCategoryByPath((params._splat ?? "").split("/").filter(Boolean));
    if (!found) throw notFound();
    const q = toProductQuery(deps, flatten([found.node]).map((n) => n.id));
    await context.queryClient.ensureQueryData(productsQuery(q));
    return { ...found, q };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Category not found — YANA BOUTIQUE" }, { name: "robots", content: "noindex" }] };
    const n = loaderData.node;
    const desc = n.description ?? `Shop ${n.name} at YANA BOUTIQUE.`;
    return { meta: [
      { title: `${n.name} — YANA BOUTIQUE` }, { name: "description", content: desc },
      { property: "og:title", content: `${n.name} — YANA BOUTIQUE` }, { property: "og:description", content: desc },{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"},{property:"og:url",content:`/category/${n.path.join("/")}`},
    ],links:[{rel:"canonical",href:`/category/${n.path.join("/")}`}] };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { node, trail, q } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(productsQuery(q));
  const setSearch = (patch: object) => navigate({ search: (p) => ({ ...p, ...patch }), resetScroll: false });
  return (
    <>
      <PageHeader eyebrow={trail.length > 1 ? trail[0]?.name ?? "Collection" : "Collection"} title={node.name}>
        <Breadcrumbs items={trail.map((t) => ({ label: t.name, path: t.path }))} />
      </PageHeader>
      {node.description && <p className="container-luxe -mt-4 mb-8 max-w-2xl text-muted-foreground">{node.description}</p>}
      {node.children.length > 0 && (
        <div className="container-luxe mb-10 flex gap-3 overflow-x-auto pb-2">
          {node.children.map((c) => (
            <Link key={c.id} to="/category/$" params={{ _splat: c.path.join("/") }} className="shrink-0 border border-gold/40 px-4 py-2.5 text-xs tracking-[0.15em] uppercase hover:bg-foreground hover:text-background">{c.name}</Link>
          ))}
        </div>
      )}
      <ProductListing data={data} search={search} setSearch={setSearch} extraFilters={node.children.length > 0 && (
        <fieldset className="border-b pb-5">
          <legend className="eyebrow mb-3 text-foreground">Subcategory</legend>
          <ul className="space-y-1.5 text-sm">
            {node.children.map((c) => <li key={c.id}><Link to="/category/$" params={{ _splat: c.path.join("/") }} className="hover:text-gold">{c.name}</Link></li>)}
          </ul>
        </fieldset>
      )} />
    </>
  );
}
