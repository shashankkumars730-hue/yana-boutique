import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { productsQuery } from "@/lib/catalog/queries";
import { parseListSearch, toProductQuery } from "@/lib/catalog/search-params";
import { ProductListing } from "@/components/shop/ProductListing";
import { PageHeader } from "@/components/shop/Section";

export const Route = createFileRoute("/search")({
  validateSearch: parseListSearch,
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    const q = toProductQuery(deps);
    if (deps.q) await context.queryClient.ensureQueryData(productsQuery(q));
    return { q };
  },
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},
    { title: "Search — YANA BOUTIQUE" }, { name: "description", content: "Search YANA BOUTIQUE clothing and jewellery." },
    { property: "og:title", content: "Search — YANA BOUTIQUE" }, { property: "og:description", content: "Find sarees, suits and jewellery." },
    { name: "robots", content: "noindex" },
  ] }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [term, setTerm] = useState(search.q ?? "");
  return (
    <>
      <PageHeader eyebrow="Search" title={search.q ? `Results for “${search.q}”` : "What are you looking for?"} />
      <form className="container-luxe mb-10" onSubmit={(e) => { e.preventDefault(); navigate({ search: { q: term.trim() || undefined } }); }}>
        <div className="flex max-w-xl items-center gap-2 border-b border-foreground/40">
          <Search className="h-4 w-4" />
          <input value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Search products" placeholder="Search by name, category, colour, material…" className="h-12 flex-1 bg-transparent outline-none" />
          {term && <button type="button" aria-label="Clear search" onClick={() => { setTerm(""); navigate({ search: {} }); }}><X className="h-4 w-4" /></button>}
        </div>
      </form>
      {search.q ? <Results /> : <p className="container-luxe text-muted-foreground">Try “saree”, “jhumka”, “silk” or “kundan”.</p>}
    </>
  );
}

function Results() {
  const { q } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(productsQuery(q));
  return <ProductListing data={data} search={search} setSearch={(patch) => navigate({ search: (p) => ({ ...p, ...patch }), resetScroll: false })} />;
}
