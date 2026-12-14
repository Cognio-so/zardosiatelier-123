import { createFileRoute } from "@tanstack/react-router";
import { ProductPageView, productHead } from "@/components/site/ProductPageView";
import { productPages } from "@/lib/site-content";

export const Route = createFileRoute("/curtain-embroidery")({
  head: () => productHead(productPages.curtains),
  component: () => <ProductPageView page={productPages.curtains} />,
});
