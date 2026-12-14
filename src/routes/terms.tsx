import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: "Terms | Zardosi Atelier",
      description: "Terms for enquiries, sampling and production with Zardosi Atelier.",
      path: "/terms",
      noIndex: true,
    }),
  component: () => (
    <LegalPage
      title="Terms"
      sections={[
        [
          "Enquiries and quotations",
          "Sending an enquiry does not create an order. Quantities, prices and timelines are confirmed in a written quotation.",
        ],
        [
          "Sampling",
          "Sampling is chargeable. Initial samples typically take 3–5 working days, subject to complexity and material availability.",
        ],
        [
          "Production and payment",
          "Production begins after sample approval, agreed specifications and the agreed advance payment.",
        ],
        [
          "Handmade variation",
          "Hand embroidery varies slightly from piece to piece. Specific tolerances are agreed during development.",
        ],
        [
          "Your artwork",
          "You confirm that you have the right to use the artwork and references you send us.",
        ],
      ]}
    />
  ),
});
