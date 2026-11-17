import type { CartLine } from "./types";
import { storeSettings } from "./store/settings";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatPrice = (n: number) => inr.format(n);

export function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

/** Display-only estimate. The server recalculates the payable amount in Part 2. */
export function estimateTotals(lines: CartLine[], couponDiscount = 0) {
  const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  const { flatRate, freeAbove } = storeSettings.shipping;
  const shipping = subtotal === 0 || subtotal >= freeAbove ? 0 : flatRate;
  const discount = Math.min(couponDiscount, subtotal);
  return { subtotal, shipping, discount, total: subtotal - discount + shipping, freeShippingGap: Math.max(0, freeAbove - subtotal) };
}
