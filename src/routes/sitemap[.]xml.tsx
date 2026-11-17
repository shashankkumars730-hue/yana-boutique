import { createFileRoute } from "@tanstack/react-router";
import { allProductSlugs, flatten, getCategoryTree } from "@/lib/catalog/repository";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const statics = ["", "/shop", "/about", "/privacy-policy", "/terms", "/shipping-policy", "/refund-policy", "/track-order", "/returns"];
        const cats = flatten(await getCategoryTree()).map((c) => `/category/${c.path.join("/")}`);
        const prods = (await allProductSlugs()).map((s) => `/product/${s}`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...statics, ...cats, ...prods].map((u) => `  <url><loc>${origin}${u}</loc></url>`).join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
