// Data-access layer. Every page reads catalogue data through these async functions.
// Part 2 swaps the bodies for Lovable Cloud queries; signatures stay the same.
import type { CategoryNode, Product, ProductPage, ProductQuery } from "../types";
import { seedCategories, seedProducts } from "./seed";

const delay = <T,>(v: T) => Promise.resolve(v);

function buildTree(): CategoryNode[] {
  const byParent = new Map<string | null, typeof seedCategories>();
  for (const cat of seedCategories) {
    const arr = byParent.get(cat.parentId) ?? [];
    arr.push(cat);
    byParent.set(cat.parentId, arr);
  }
  const make = (parentId: string | null, path: string[]): CategoryNode[] =>
    (byParent.get(parentId) ?? [])
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((cat) => {
        const p = [...path, cat.slug];
        return { ...cat, path: p, children: make(cat.id, p) };
      });
  return make(null, []);
}

export function flatten(nodes: CategoryNode[]): CategoryNode[] {
  return nodes.flatMap((n) => [n, ...flatten(n.children)]);
}

export const getCategoryTree = () => delay(buildTree());

/** Resolve a slug path (any depth) to the node and its ancestor trail. */
export async function getCategoryByPath(slugs: string[]) {
  let level = buildTree();
  const trail: CategoryNode[] = [];
  for (const s of slugs) {
    const found = level.find((n) => n.slug === s);
    if (!found) return null;
    trail.push(found);
    level = found.children;
  }
  const node = trail[trail.length - 1];
  return node ? { node, trail } : null;
}

const descendantIds = (node: CategoryNode) => flatten([node]).map((n) => n.id);

export async function getCategoryIdsForPath(slugs: string[]) {
  const r = await getCategoryByPath(slugs);
  return r ? descendantIds(r.node) : [];
}

function categoryNames(p: Product) {
  const all = flatten(buildTree());
  const node = all.find((n) => n.id === p.categoryId);
  return node ? node.path.map((s) => all.find((a) => a.slug === s)?.name ?? s).join(" ") : "";
}

export async function listProducts(q: ProductQuery = {}): Promise<ProductPage> {
  const pageSize = q.pageSize ?? 12;
  const page = Math.max(1, q.page ?? 1);
  let items = seedProducts.slice();
  if (q.categoryIds?.length) items = items.filter((p) => q.categoryIds!.includes(p.categoryId));
  if (q.tag) items = items.filter((p) => p.tags.includes(q.tag!));
  if (q.q) {
    const terms = q.q.toLowerCase().split(/\s+/).filter(Boolean);
    items = items.filter((p) => {
      const hay = [p.name, p.description, p.material, ...(p.colours ?? []), categoryNames(p)].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }
  const facetBase = items;
  if (q.minPrice != null) items = items.filter((p) => p.price >= q.minPrice!);
  if (q.maxPrice != null) items = items.filter((p) => p.price <= q.maxPrice!);
  if (q.sizes?.length) items = items.filter((p) => p.sizes?.some((s) => q.sizes!.includes(s)));
  if (q.colours?.length) items = items.filter((p) => p.colours?.some((s) => q.colours!.includes(s)));
  if (q.materials?.length) items = items.filter((p) => p.material && q.materials!.includes(p.material));
  if (q.inStockOnly) items = items.filter((p) => p.inStock);
  const sorters: Record<string, (a: Product, b: Product) => number> = {
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    popularity: (a, b) => b.popularity - a.popularity,
    bestsellers: (a, b) => Number(b.tags.includes("bestseller")) - Number(a.tags.includes("bestseller")) || b.popularity - a.popularity,
  };
  items.sort(sorters[q.sort ?? "newest"]);
  const uniq = (xs: (string | undefined)[]) => [...new Set(xs.filter(Boolean) as string[])].sort();
  return delay({
    items: items.slice((page - 1) * pageSize, page * pageSize),
    total: items.length,
    page,
    pageSize,
    facets: {
      sizes: uniq(facetBase.flatMap((p) => p.sizes ?? [])),
      colours: uniq(facetBase.flatMap((p) => p.colours ?? [])),
      materials: uniq(facetBase.map((p) => p.material)),
      priceMax: Math.max(0, ...facetBase.map((p) => p.price)),
    },
  });
}

export async function getProduct(slug: string) {
  const product = seedProducts.find((p) => p.slug === slug) ?? null;
  if (!product) return null;
  const all = flatten(buildTree());
  const cat = all.find((n) => n.id === product.categoryId);
  const trail = cat ? cat.path.map((s) => all.find((a) => a.slug === s)).filter((x): x is NonNullable<typeof x> => !!x) : [];
  return { product, trail };
}

export async function getRelated(product: Product, limit = 4) {
  return seedProducts.filter((p) => p.id !== product.id && p.kind === product.kind).slice(0, limit);
}

export async function searchSuggestions(term: string) {
  if (term.trim().length < 2) return [];
  return (await listProducts({ q: term, pageSize: 5, sort: "popularity" })).items;
}

export const allProductSlugs = () => delay(seedProducts.map((p) => p.slug));

/** Coupons are validated on the server in Part 2; none are active yet. */
export async function validateCoupon(code: string): Promise<{ ok: true; discount: number } | { ok: false; message: string }> {
  if (!code.trim()) return { ok: false, message: "Please enter a coupon code." };
  return { ok: false, message: "This coupon code is invalid or has expired." };
}

/** PIN-code serviceability is checked against the courier list in Part 2. */
export async function checkPincode(pin: string) {
  if (!/^[1-9]\d{5}$/.test(pin)) return { ok: false as const, message: "Please enter a valid 6-digit PIN code." };
  return { ok: true as const, message: "Delivery estimates for this PIN code will be shown once our courier partners are connected." };
}
