// TEMPORARY sample catalogue so the storefront can be previewed.
// Part 2 replaces this with Lovable Cloud tables; nothing else imports this file
// except the repository, so swapping the source needs no UI changes.
import type { Category, Product } from "../types";
import hero from "@/assets/hero-editorial.jpg";
import clothing from "@/assets/cat-clothing.jpg";
import jewellery from "@/assets/cat-jewellery.jpg";
import lehenga from "@/assets/prod-lehenga.jpg";
import kurti from "@/assets/prod-kurti.jpg";
import coord from "@/assets/prod-coord.jpg";
import earrings from "@/assets/prod-earrings.jpg";
import bangles from "@/assets/prod-bangles.jpg";

export const media = { hero, clothing, jewellery, lehenga, kurti, coord, earrings, bangles };

const c = (id: string, name: string, parentId: string | null, sortOrder: number, extra: Partial<Category> = {}): Category => ({
  id, slug: id.split("/").pop()!, name, parentId, sortOrder, ...extra,
});

export const seedCategories: Category[] = [
  c("clothing", "Clothing", null, 1, { image: clothing, description: "Sarees, suits, lehengas and everyday elegance, curated for every occasion." }),
  c("jewellery", "Jewellery", null, 2, { image: jewellery, description: "Statement sets, jhumkas and fine finishing touches." }),
  c("sarees", "Sarees", "clothing", 1, { image: hero }),
  c("banarasi-sarees", "Banarasi Sarees", "sarees", 1),
  c("silk-sarees", "Silk Sarees", "sarees", 2),
  c("designer-sarees", "Designer Sarees", "sarees", 3),
  c("suits", "Suits", "clothing", 2, { image: clothing }),
  c("party-wear-suits", "Party Wear Suits", "suits", 1),
  c("embroidered-suits", "Embroidered Suits", "suits", 2),
  c("lehengas", "Lehengas", "clothing", 3, { image: lehenga }),
  c("kurtis", "Kurtis", "clothing", 4, { image: kurti }),
  c("co-ord-sets", "Co-ord Sets", "clothing", 5, { image: coord }),
  c("western-wear", "Western Wear", "clothing", 6, { image: coord }),
  c("party-wear", "Party Wear", "clothing", 7),
  c("new-arrivals-clothing", "New Arrivals", "clothing", 8),
  c("earrings", "Earrings", "jewellery", 1, { image: earrings }),
  c("jhumkas", "Jhumkas", "earrings", 1),
  c("studs", "Studs", "earrings", 2),
  c("pendants", "Pendants", "jewellery", 2, { image: bangles }),
  c("necklaces", "Necklaces", "jewellery", 3, { image: jewellery }),
  c("complete-sets", "Complete Jewellery Sets", "jewellery", 4, { image: jewellery }),
  c("bridal-sets", "Bridal Sets", "complete-sets", 1),
  c("party-wear-sets", "Party Wear Sets", "complete-sets", 2),
  c("bangles", "Bangles", "jewellery", 5, { image: bangles }),
  c("bracelets", "Bracelets", "jewellery", 6),
  c("rings", "Rings", "jewellery", 7),
  c("maang-tikka", "Maang Tikka", "jewellery", 8),
  c("bridal-jewellery", "Bridal Jewellery", "jewellery", 9),
];

let n = 0;
const p = (x: Omit<Product, "id" | "createdAt" | "popularity" | "inStock" | "tags"> & Partial<Product>): Product => {
  n++;
  return { id: `p${n}`, createdAt: new Date(Date.UTC(2026, 9, 30 - n)).toISOString(), popularity: 100 - n * 3, inStock: true, tags: [], ...x };
};
const SZ = ["XS", "S", "M", "L", "XL", "XXL"];
const img = (url: string, alt: string, ...more: string[]): Product["images"] => [{ url, alt }, ...more.map((u) => ({ url: u, alt }))];

export const seedProducts: Product[] = [
  p({ slug: "rose-gold-banarasi-silk-saree", name: "Rose Gold Banarasi Silk Saree", kind: "clothing", categoryId: "banarasi-sarees", price: 8499, compareAtPrice: 10999, images: img(hero, "Rose gold Banarasi silk saree", clothing), colours: ["Rose Gold", "Blush"], material: "Banarasi Silk", sizes: ["Free Size"], tags: ["featured", "bestseller", "trending"], description: "A soft rose-gold Banarasi silk saree with intricate zari weaving throughout, paired with an unstitched blouse piece." }),
  p({ slug: "maroon-bridal-velvet-lehenga", name: "Maroon Bridal Velvet Lehenga", kind: "clothing", categoryId: "lehengas", price: 24999, compareAtPrice: 29999, images: img(lehenga, "Maroon bridal lehenga"), colours: ["Maroon"], material: "Velvet", sizes: SZ.slice(1, 5), tags: ["featured", "bestseller"], description: "Rich maroon velvet lehenga with hand-finished zardozi embroidery, matching blouse and a net dupatta." }),
  p({ slug: "ivory-embroidered-anarkali-suit", name: "Ivory Embroidered Anarkali Suit", kind: "clothing", categoryId: "embroidered-suits", price: 6299, compareAtPrice: 7499, images: img(clothing, "Ivory embroidered anarkali suit"), colours: ["Ivory", "Beige"], material: "Georgette", sizes: SZ, tags: ["new", "trending"], description: "Flowing georgette anarkali in ivory with delicate thread and sequin work, complete with dupatta." }),
  p({ slug: "sage-embroidered-cotton-kurti", name: "Sage Embroidered Cotton Kurti", kind: "clothing", categoryId: "kurtis", price: 1899, compareAtPrice: 2299, images: img(kurti, "Sage green kurti"), colours: ["Sage Green"], material: "Cotton", sizes: SZ, tags: ["new", "bestseller"], description: "Breathable cotton kurti in sage with gold-tone floral embroidery along the neckline and sleeves." }),
  p({ slug: "ivory-linen-co-ord-set", name: "Ivory Linen Co-ord Set", kind: "clothing", categoryId: "co-ord-sets", price: 3499, images: img(coord, "Ivory linen co-ord set"), colours: ["Ivory"], material: "Linen", sizes: SZ, tags: ["new", "trending"], description: "Relaxed linen shirt and wide-leg trousers — effortless, polished and made for warm days." }),
  p({ slug: "classic-linen-shirt-trousers", name: "Classic Linen Shirt & Trousers", kind: "clothing", categoryId: "western-wear", price: 2999, compareAtPrice: 3599, images: img(coord, "Linen western wear"), colours: ["Ivory", "Sand"], material: "Linen", sizes: SZ, tags: ["trending"], inStock: false, description: "A tailored western separates set in soft linen." }),
  p({ slug: "blush-designer-saree", name: "Blush Designer Saree", kind: "clothing", categoryId: "designer-sarees", price: 5999, images: img(hero, "Blush designer saree"), colours: ["Blush"], material: "Silk Blend", sizes: ["Free Size"], tags: ["new"], description: "A lightweight designer saree in blush with a woven gold border." }),
  p({ slug: "kundan-pearl-necklace-set", name: "Kundan Pearl Necklace Set", kind: "jewellery", categoryId: "party-wear-sets", price: 4299, compareAtPrice: 5499, images: img(jewellery, "Kundan pearl necklace set"), colours: ["Gold"], material: "Kundan, Faux Pearl", tags: ["featured", "bestseller", "trending"], description: "Kundan choker with layered pearl drops and matching jhumkas — a timeless festive set." }),
  p({ slug: "ruby-pearl-temple-jhumkas", name: "Ruby & Pearl Temple Jhumkas", kind: "jewellery", categoryId: "jhumkas", price: 1599, compareAtPrice: 1999, images: img(earrings, "Ruby pearl jhumkas"), colours: ["Gold", "Ruby"], material: "Gold-plated Brass", tags: ["new", "bestseller"], description: "Temple-style jhumkas with ruby-tone stones and pearl fringe." }),
  p({ slug: "textured-gold-bangle-stack", name: "Textured Gold Bangle Stack", kind: "jewellery", categoryId: "bangles", price: 2199, images: img(bangles, "Gold bangle stack"), sizes: ["2.4", "2.6", "2.8"], colours: ["Gold"], material: "Gold-plated Brass", tags: ["new", "trending"], description: "A stack of five textured bangles to wear together or apart." }),
  p({ slug: "north-star-pendant", name: "North Star Pendant", kind: "jewellery", categoryId: "pendants", price: 1299, compareAtPrice: 1499, images: img(bangles, "Star pendant necklace"), colours: ["Gold"], material: "Gold-plated Silver", tags: ["featured"], description: "A dainty engraved star pendant on a fine chain." }),
  p({ slug: "kundan-bridal-choker-set", name: "Kundan Bridal Choker Set", kind: "jewellery", categoryId: "bridal-sets", price: 9999, compareAtPrice: 12499, images: img(jewellery, "Bridal choker set", lehenga), colours: ["Gold"], material: "Kundan, Faux Pearl", tags: ["bestseller"], description: "Grand kundan bridal choker with jhumkas, crafted for your big day." }),
];
