import { discountPercent, formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export function Price({ price, compareAt, className }: { price: number; compareAt?: number | undefined; className?: string | undefined }) {
  const off = discountPercent(price, compareAt);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span className="font-medium text-foreground">{formatPrice(price)}</span>
      {off > 0 && <>
        <span className="text-sm text-muted-foreground line-through">{formatPrice(compareAt!)}</span>
        <span className="text-xs font-medium tracking-wide text-destructive">{off}% off</span>
      </>}
    </div>
  );
}
