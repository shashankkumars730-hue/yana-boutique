// Cart + wishlist state. The browser copy is only a convenience cache;
// Part 2 syncs it to the customer's account and re-prices everything on the server.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartLine, Product } from "../types";

type Ctx = {
  lines: CartLine[];
  count: number;
  add: (p: Product, opts?: { size?: string | undefined; colour?: string | undefined; quantity?: number | undefined }) => void;
  update: (i: number, quantity: number) => void;
  remove: (i: number) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (productId: string) => void;
  isWished: (productId: string) => boolean;
};
const StoreCtx = createContext<Ctx | null>(null);

function useCached<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(key); if (raw) setV(JSON.parse(raw)); } catch { /* ignore */ }
    setReady(true);
  }, [key]);
  useEffect(() => { if (ready) localStorage.setItem(key, JSON.stringify(v)); }, [key, v, ready]);
  return [v, setV] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useCached<CartLine[]>("yana.cart", []);
  const [wishlist, setWish] = useCached<string[]>("yana.wishlist", []);
  const value = useMemo<Ctx>(() => ({
    lines,
    count: lines.reduce((s, l) => s + l.quantity, 0),
    add: (p, o = {}) => setLines((ls) => {
      const i = ls.findIndex((l) => l.productId === p.id && l.size === o.size && l.colour === o.colour);
      const qty = o.quantity ?? 1;
      if (i >= 0) return ls.map((l, j) => (j === i ? { ...l, quantity: Math.min(10, l.quantity + qty) } : l));
      return [...ls, { productId: p.id, slug: p.slug, name: p.name, image: p.images[0].url, unitPrice: p.price, size: o.size, colour: o.colour, quantity: qty }];
    }),
    update: (i, q) => setLines((ls) => ls.map((l, j) => (j === i ? { ...l, quantity: Math.max(1, Math.min(10, q)) } : l))),
    remove: (i) => setLines((ls) => ls.filter((_, j) => j !== i)),
    clear: () => setLines([]),
    wishlist,
    toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    isWished: (id) => wishlist.includes(id),
  }), [lines, wishlist, setLines, setWish]);
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore must be inside StoreProvider");
  return c;
}
