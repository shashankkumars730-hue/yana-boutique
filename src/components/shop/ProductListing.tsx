import { useState, type ReactNode } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { ProductPage, SortKey } from "@/lib/types";
import { SORT_LABELS, type ListSearch } from "@/lib/catalog/search-params";
import { ProductGrid } from "./ProductCard";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type Props = {
  data: ProductPage;
  search: ListSearch;
  setSearch: (patch: Partial<ListSearch>) => void;
  extraFilters?: ReactNode | undefined; // category / subcategory pickers supplied by the page
};

function toggle(csv: string | undefined, v: string) {
  const s = new Set(csv ? csv.split(",") : []);
  s.has(v) ? s.delete(v) : s.add(v);
  return s.size ? [...s].join(",") : undefined;
}

function Chips({ title, options, value, onToggle }: { title: string; options: string[]; value?: string | undefined; onToggle: (v: string) => void }) {
  if (!options.length) return null;
  const sel = new Set(value?.split(",") ?? []);
  return (
    <fieldset className="border-b py-5">
      <legend className="eyebrow mb-3 text-foreground">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" onClick={() => onToggle(o)} aria-pressed={sel.has(o)}
            className={cn("min-h-9 border px-3 text-xs transition-colors", sel.has(o) ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}>{o}</button>
        ))}
      </div>
    </fieldset>
  );
}

function Filters({ data, search, setSearch, extraFilters }: Props) {
  const [min, setMin] = useState(search.min?.toString() ?? "");
  const [max, setMax] = useState(search.max?.toString() ?? "");
  return (
    <div>
      {extraFilters}
      <fieldset className="border-b py-5">
        <legend className="eyebrow mb-3 text-foreground">Price</legend>
        <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); setSearch({ min: min ? Number(min) : undefined, max: max ? Number(max) : undefined, page: undefined }); }}>
          <input inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} placeholder="Min" aria-label="Minimum price" className="h-9 w-full border bg-transparent px-2 text-sm" />
          <span>–</span>
          <input inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} placeholder={`${data.facets.priceMax}`} aria-label="Maximum price" className="h-9 w-full border bg-transparent px-2 text-sm" />
          <Button type="submit" variant="hairline" size="sm" className="h-9 rounded-none">Go</Button>
        </form>
      </fieldset>
      <Chips title="Size" options={data.facets.sizes} value={search.size} onToggle={(v) => setSearch({ size: toggle(search.size, v), page: undefined })} />
      <Chips title="Colour" options={data.facets.colours} value={search.colour} onToggle={(v) => setSearch({ colour: toggle(search.colour, v), page: undefined })} />
      <Chips title="Material" options={data.facets.materials} value={search.material} onToggle={(v) => setSearch({ material: toggle(search.material, v), page: undefined })} />
      <label className="flex cursor-pointer items-center gap-3 py-5 text-sm">
        <input type="checkbox" checked={!!search.stock} onChange={(e) => setSearch({ stock: e.target.checked || undefined, page: undefined })} className="h-4 w-4 accent-[var(--gold)]" />
        In stock only
      </label>
    </div>
  );
}

export function ProductListing(props: Props) {
  const { data, search, setSearch } = props;
  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const active = [search.size, search.colour, search.material, search.min, search.max, search.stock].some((v) => v != null);
  return (
    <div className="container-luxe grid gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block"><Filters {...props} /></aside>
      <div>
        <div className="mb-6 flex items-center justify-between gap-3 border-y py-3">
          <Sheet>
            <SheetTrigger asChild><Button variant="hairline" size="sm" className="rounded-none lg:hidden"><SlidersHorizontal className="h-3.5 w-3.5" />Filters</Button></SheetTrigger>
            <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto bg-background"><SheetTitle className="font-serif text-2xl">Filters</SheetTitle><Filters {...props} /></SheetContent>
          </Sheet>
          <p className="hidden text-sm text-muted-foreground lg:block">{data.total} {data.total === 1 ? "product" : "products"}</p>
          <label className="flex items-center gap-2 text-sm">
            <span className="hidden text-muted-foreground sm:inline">Sort by</span>
            <select value={search.sort ?? "newest"} onChange={(e) => setSearch({ sort: e.target.value as SortKey, page: undefined })} className="h-9 border bg-transparent px-2 text-sm" aria-label="Sort products">
              {Object.entries(SORT_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
        </div>
        <p className="mb-4 text-sm text-muted-foreground lg:hidden">{data.total} {data.total === 1 ? "product" : "products"}</p>
        {active && (
          <button onClick={() => setSearch({ size: undefined, colour: undefined, material: undefined, min: undefined, max: undefined, stock: undefined, page: undefined })}
            className="mb-6 inline-flex items-center gap-1 text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground"><X className="h-3 w-3" />Clear filters</button>
        )}
        {data.items.length ? <ProductGrid products={data.items} className="lg:grid-cols-3 xl:grid-cols-4" /> : (
          <div className="py-24 text-center"><h2 className="text-3xl">Nothing here yet</h2><p className="mt-2 text-sm text-muted-foreground">Try removing a filter or browsing another category.</p></div>
        )}
        {pages > 1 && (
          <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => { setSearch({ page: n === 1 ? undefined : n }); window.scrollTo({ top: 0 }); }} aria-current={n === data.page ? "page" : undefined}
                className={cn("grid h-10 w-10 place-items-center border text-sm", n === data.page ? "border-foreground bg-foreground text-background" : "hover:border-foreground")}>{n}</button>
            ))}
          </nav>
        )}
        <p className="mt-6 text-center text-xs text-muted-foreground">Showing {data.items.length} of {data.total}{data.total > 0 && ` · from ${formatPrice(Math.min(...data.items.map((i) => i.price), Infinity) || 0)}`}</p>
      </div>
    </div>
  );
}
