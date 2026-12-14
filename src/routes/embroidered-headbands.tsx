import { createFileRoute } from "@tanstack/react-router";
import { ProductPageView, productHead } from "@/components/site/ProductPageView";
import { productPages } from "@/lib/site-content";

export const Route = createFileRoute("/embroidered-headbands")({
  head: () => productHead(productPages.headbands),
  component: () => <ProductPageView page={productPages.headbands} />,
});
