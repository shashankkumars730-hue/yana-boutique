import type { CategoryNode, Product, ProductPage, ProductQuery } from '../types';
import { readCategories,readProducts,readProduct } from '../commerce/catalog.functions';
import { resolveMedia } from '../commerce/media';
export function flatten(nodes:CategoryNode[]):CategoryNode[]{return nodes.flatMap(n=>[n,...flatten(n.children)]);}
export async function getCategoryTree():Promise<CategoryNode[]>{const cats=await readCategories();const make=(parent:string|null,path:string[],seen:Set<string>):CategoryNode[]=>cats.filter(c=>c.parent_id===parent&&!seen.has(c.id)).map(c=>({id:c.id,slug:c.slug,name:c.name,description:c.description??undefined,image:c.image?resolveMedia(c.image):undefined,parentId:c.parent_id,sortOrder:c.sort_order,path:[...path,c.slug],children:make(c.id,[...path,c.slug],new Set([...seen,c.id]))}));return make(null,[],new Set());}
export async function getCategoryByPath(slugs:string[]){let level=await getCategoryTree();const trail:CategoryNode[]=[];for(const s of slugs){const n=level.find(n=>n.slug===s);if(!n)return null;trail.push(n);level=n.children;}const node=trail.at(-1);return node?{node,trail}:null;}
export async function getCategoryIdsForPath(slugs:string[]){const r=await getCategoryByPath(slugs);return r?flatten([r.node]).map(n=>n.id):[];}
type Row=NonNullable<Awaited<ReturnType<typeof readProduct>>>;
function mapProduct(p:Row):Product{const images=p.product_images.sort((a,b)=>(a.sort_order??0)-(b.sort_order??0)).map(i=>({url:resolveMedia(i.url),alt:i.alt}));const first=images[0];return {id:p.id,name:p.name,slug:p.slug,description:p.description,kind:p.kind==='clothing'?'clothing':p.kind==='jewellery'?'jewellery':'other',categoryId:p.category_id,price:p.price,compareAtPrice:p.compare_at_price??undefined,images:first?[first,...images.slice(1)]:[{url:'',alt:p.name}],sizes:p.sizes??[],colours:p.colours??[],material:p.material??undefined,tags:p.tags??[],inStock:p.inventory.some(i=>i.quantity>i.reserved),popularity:p.popularity??0,createdAt:p.created_at??''};}
export async function listProducts(q:ProductQuery={}):Promise<ProductPage>{const r=await readProducts({data:q});const items=r.rows.map(mapProduct);const uniq=(xs:string[])=>[...new Set(xs)].sort();return {...r,items:q.inStockOnly?items.filter(p=>p.inStock):items,facets:{sizes:uniq(items.flatMap(p=>p.sizes??[])),colours:uniq(items.flatMap(p=>p.colours??[])),materials:uniq(items.flatMap(p=>p.material?[p.material]:[])),priceMax:Math.max(0,...items.map(p=>p.price))}};}
export async function getProduct(slug:string){const p=await readProduct({data:slug});if(!p)return null;const product=mapProduct(p);const all=flatten(await getCategoryTree());const cat=all.find(c=>c.id===p.category_id);const trail=cat?cat.path.map((_,i)=>all.find(c=>c.path.join('/')===cat.path.slice(0,i+1).join('/'))).filter((x):x is CategoryNode=>!!x):[];return {product,trail};}
export async function getRelated(p:Product,limit=4){return (await listProducts({categoryIds:[p.categoryId],pageSize:limit+1})).items.filter(x=>x.id!==p.id).slice(0,limit);}
export async function searchSuggestions(term:string){return term.trim().length<2?[]:(await listProducts({q:term,pageSize:5})).items;}
export const allProductSlugs=async()=>(await listProducts({pageSize:100})).items.map(p=>p.slug);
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
