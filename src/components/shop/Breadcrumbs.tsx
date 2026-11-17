import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; path?: string[] | undefined; to?: "/shop" | undefined };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link to="/" className="hover:text-foreground">Home</Link></li>
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight className="h-3 w-3" />
            {i === items.length - 1 ? <span className="text-foreground">{c.label}</span>
              : c.path ? <Link to="/category/$" params={{ _splat: c.path.join("/") }} className="hover:text-foreground">{c.label}</Link>
              : <Link to="/shop" className="hover:text-foreground">{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
