import { createFileRoute } from "@tanstack/react-router";
import { pages } from "@/lib/content/pages";
import { ContentPageView } from "@/components/shop/ContentPageView";

const page = pages["shipping-policy"];
export const Route = createFileRoute("/shipping-policy")({
  head: () => ({ meta: [{name:"twitter:card",content:"summary_large_image"},{property:"og:type",content:"website"},
    { title: `${page.title} — YANA BOUTIQUE` }, { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — YANA BOUTIQUE` }, { property: "og:description", content: page.intro },
  ] }),
  component: () => <ContentPageView page={page} />,
});
