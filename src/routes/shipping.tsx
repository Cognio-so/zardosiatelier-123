import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/shipping")({
  head: () =>
    pageHead({
      title: "Shipping Policy | Zardosi Atelier",
      description: "How Zardosi Atelier ships orders internationally.",
      path: "/shipping",
      noIndex: true,
    }),
  component: () => (
    <LegalPage
      title="Shipping Policy"
      sections={[
        [
          "Carriers",
          "Orders are packed and dispatched through agreed shipping partners, including DHL Express.",
        ],
        ["Costs", "Shipping is charged separately from production."],
        [
          "Customs and duties",
          "Customs and destination charges depend on applicable regulations and the agreed terms.",
        ],
        [
          "Timelines",
          "Dispatch dates are agreed for each order. Small-batch production may take 1–2 weeks where feasible, before transit time.",
        ],
      ]}
    />
  ),
});
