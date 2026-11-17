import type { ProductQuery, SortKey } from "../types";

export type ListSearch = {
  q?: string | undefined; tag?: string | undefined; sort?: SortKey | undefined; page?: number | undefined;
  min?: number | undefined; max?: number | undefined; size?: string | undefined; colour?: string | undefined; material?: string | undefined; stock?: boolean | undefined; cat?: string | undefined;
};

const SORTS: SortKey[] = ["newest", "price-asc", "price-desc", "popularity", "bestsellers"];
const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 100) : undefined);
const num = (v: unknown) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : undefined; };

export function parseListSearch(s: Record<string, unknown>): ListSearch {
  return {
    q: str(s["q"]), tag: str(s["tag"]), cat: str(s["cat"]),
    sort: SORTS.includes(s["sort"] as SortKey) ? (s["sort"] as SortKey) : undefined,
    page: num(s["page"]), min: num(s["min"]), max: num(s["max"]),
    size: str(s["size"]), colour: str(s["colour"]), material: str(s["material"]),
    stock: s["stock"] === true || s["stock"] === "true" ? true : undefined,
  };
}

const list = (v?: string) => (v ? v.split(",").filter(Boolean) : undefined);

export function toProductQuery(s: ListSearch, categoryIds?: string[]): ProductQuery {
  return {
    categoryIds, q: s.q, tag: s.tag, sort: s.sort ?? "newest", page: s.page ?? 1, pageSize: 12,
    minPrice: s.min, maxPrice: s.max, sizes: list(s.size), colours: list(s.colour), materials: list(s.material), inStockOnly: s.stock,
  };
}

export const SORT_LABELS: Record<SortKey, string> = {
  newest: "Newest", "price-asc": "Price: Low to High", "price-desc": "Price: High to Low", popularity: "Popularity", bestsellers: "Best Sellers",
};
