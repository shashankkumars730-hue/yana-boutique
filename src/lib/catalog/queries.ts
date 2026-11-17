import { queryOptions } from "@tanstack/react-query";
import type { ProductQuery } from "../types";
import * as repo from "./repository";

export const categoryTreeQuery = () => queryOptions({ queryKey: ["categories"], queryFn: repo.getCategoryTree, staleTime: 5 * 60_000 });
export const productsQuery = (q: ProductQuery) => queryOptions({ queryKey: ["products", q], queryFn: () => repo.listProducts(q) });
export const productQuery = (slug: string) => queryOptions({ queryKey: ["product", slug], queryFn: () => repo.getProduct(slug) });
