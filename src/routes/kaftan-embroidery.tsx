import { createFileRoute } from "@tanstack/react-router";
import { ProductPageView, productHead } from "@/components/site/ProductPageView";
import { productPages } from "@/lib/site-content";

export const Route = createFileRoute("/kaftan-embroidery")({
  head: () => productHead(productPages.kaftan),
  component: () => <ProductPageView page={productPages.kaftan} />,
});
