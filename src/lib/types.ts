// Shared domain models. These mirror the database tables planned for Part 2.
export type Category = {
  id: string;
  slug: string;
  name: string;
  description?: string | undefined;
  image?: string | undefined;
  parentId: string | null;
  sortOrder: number;
};

export type CategoryNode = Category & { children: CategoryNode[]; path: string[] };

export type ProductImage = { url: string; alt: string };

export type ProductKind = "clothing" | "jewellery" | "other";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  kind: ProductKind;
  categoryId: string;
  price: number; // selling price, INR
  compareAtPrice?: number | undefined; // original price, INR
  images: [ProductImage, ...ProductImage[]];
  sizes?: string[] | undefined;
  colours?: string[] | undefined;
  material?: string | undefined;
  inStock: boolean;
  tags: string[]; // "new", "bestseller", "trending", "featured"
  popularity: number;
  createdAt: string;
  rating?: { average: number; count: number } | undefined;
};

export type SortKey = "newest" | "price-asc" | "price-desc" | "popularity" | "bestsellers";

export type ProductQuery = {
  categoryIds?: string[] | undefined;
  q?: string | undefined;
  minPrice?: number | undefined;
  maxPrice?: number | undefined;
  sizes?: string[] | undefined;
  colours?: string[] | undefined;
  materials?: string[] | undefined;
  inStockOnly?: boolean | undefined;
  tag?: string | undefined;
  sort?: SortKey | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
};

export type ProductPage = {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  facets: { sizes: string[]; colours: string[]; materials: string[]; priceMax: number };
};

export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  size?: string | undefined;
  colour?: string | undefined;
  quantity: number;
};

export type OrderStatus =
  | "confirmed"
  | "payment_pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "return_requested"
  | "returned";
