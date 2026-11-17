import { Link } from "@tanstack/react-router";
import { useSettings,ShopImage } from "@/lib/commerce/context";
import { cn } from "@/lib/utils";

export function Logo({ className, link = true }: { className?: string | undefined; link?: boolean | undefined }) {
  const storeSettings=useSettings();
  const img = (
    <ShopImage src={storeSettings.logoUrl} alt="YANA BOUTIQUE — Clothing & Jewellery" width={640} height={640}
      className={cn("h-14 w-14 object-contain", className)} />
  );
  return link ? <Link to="/" aria-label="YANA BOUTIQUE home" className="shrink-0">{img}</Link> : img;
}
