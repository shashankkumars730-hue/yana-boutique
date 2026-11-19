import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/store/cart";
import { discountPercent } from "@/lib/pricing";
import { Price } from "./Price";
import { cn } from "@/lib/utils";
import {ShopImage} from '@/lib/commerce/context';
import { Skeleton } from "@/components/ui/skeleton";

export function ProductCard({ product }: { product: Product }) {
  const { isWished, toggleWish } = useStore();
  const wished = isWished(product.id);
  const off = discountPercent(product.price, product.compareAtPrice);
  return (
    <article className="group relative">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <ShopImage src={product.images[0].url} alt={product.images[0].alt} loading="lazy" width={800} height={1000}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          {off > 0 && <span className="absolute left-2 top-2 bg-background/90 px-2 py-1 text-[10px] tracking-[0.15em] uppercase">{off}% off</span>}
          {!product.inStock && <span className="absolute inset-x-0 bottom-0 bg-primary/85 py-1.5 text-center text-[10px] tracking-[0.2em] uppercase text-primary-foreground">Out of stock</span>}
        </div>
        <h3 className="mt-3 font-serif text-lg leading-snug line-clamp-2">{product.name}</h3>
        <Price price={product.price} compareAt={product.compareAtPrice} className="mt-1 text-sm" />
      </Link>
      <button type="button" onClick={() => toggleWish(product.id)} aria-pressed={wished}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-background/90 transition hover:bg-background">
        <Heart className={cn("h-4 w-4", wished && "fill-gold text-gold")} />
      </button>
    </article>
  );
}

export function ProductGrid({ products, className }: { products: Product[]; className?: string | undefined }) {
  return (
    <div className={cn("grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6", className)}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number | undefined }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}><Skeleton className="aspect-[4/5] w-full" /><Skeleton className="mt-3 h-4 w-3/4" /><Skeleton className="mt-2 h-4 w-1/3" /></div>
      ))}
    </div>
  );
}
