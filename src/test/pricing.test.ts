import { describe, expect, it } from "vitest";
import { discountPercent, estimateTotals } from "@/lib/pricing";
import { listProducts } from "@/lib/catalog/repository";

const line = (unitPrice: number, quantity = 1) => ({ productId: "x", slug: "x", name: "x", image: "", unitPrice, quantity });

describe("pricing", () => {
  it("charges flat shipping below the free-shipping threshold", () => {
    expect(estimateTotals([line(1000)]).shipping).toBe(99);
  });
  it("ships free at or above the threshold", () => {
    expect(estimateTotals([line(1999)]).shipping).toBe(0);
  });
  it("rounds the discount percentage", () => {
    expect(discountPercent(8499, 10999)).toBe(23);
  });
});

describe("catalogue", () => {
  it("paginates instead of returning the whole catalogue", async () => {
    const r = await listProducts({ pageSize: 5 });
    expect(r.items.length).toBe(5);
    expect(r.total).toBeGreaterThan(5);
  });
});
