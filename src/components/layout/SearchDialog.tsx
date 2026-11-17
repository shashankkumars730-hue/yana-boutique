import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchSuggestions } from "@/lib/catalog/repository";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/pricing";

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => searchSuggestions(term).then(setResults), 200);
    return () => clearTimeout(t);
  }, [term]);
  const close = () => { onOpenChange(false); setTerm(""); };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[10%] translate-y-0 max-w-xl rounded-none p-0 gap-0">
        <DialogTitle className="sr-only">Search the boutique</DialogTitle>
        <form className="flex items-center gap-2 border-b px-4" onSubmit={(e) => {
          e.preventDefault();
          if (!term.trim()) return;
          navigate({ to: "/search", search: { q: term.trim() } });
          close();
        }}>
          <Search className="h-4 w-4 text-muted-foreground" />
          <input autoFocus value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search sarees, jhumkas, silk…" aria-label="Search"
            className="h-14 flex-1 bg-transparent text-base outline-none" />
          {term && <button type="button" onClick={() => setTerm("")} aria-label="Clear search"><X className="h-4 w-4" /></button>}
        </form>
        {results.length > 0 && (
          <ul className="max-h-80 overflow-y-auto py-2">
            {results.map((p) => (
              <li key={p.id}>
                <Link to="/product/$slug" params={{ slug: p.slug }} onClick={close} className="flex items-center gap-3 px-4 py-2 hover:bg-muted">
                  <img src={p.images[0].url} alt="" className="h-12 w-10 object-cover" loading="lazy" />
                  <span className="flex-1 text-sm">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {term.trim().length >= 2 && results.length === 0 && <p className="px-4 py-6 text-sm text-muted-foreground">No matches for “{term}”.</p>}
      </DialogContent>
    </Dialog>
  );
}
