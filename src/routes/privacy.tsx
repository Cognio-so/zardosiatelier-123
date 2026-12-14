import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: "Privacy Policy | Zardosi Atelier",
      description: "How Zardosi Atelier handles information you send us.",
      path: "/privacy",
      noIndex: true,
    }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      sections={[
        [
          "What we collect",
          "The details you enter in the enquiry form (name, brand, email, country, website, project information) and any file you upload. We also record your IP address and browser type to prevent spam and abuse.",
        ],
        [
          "How we use it",
          "To assess and reply to your enquiry, prepare samples and quotations, and keep our records. We do not sell your information.",
        ],
        [
          "Artwork and designs",
          "Files you send are treated as confidential and used only to assess and deliver your project.",
        ],
        [
          "Services that process it",
          "Our website hosting and file storage, email delivery, spam protection (Google reCAPTCHA) and, where enabled, website analytics (DataFast and, where set up, Google Analytics).",
        ],
        [
          "Your choices",
          "You can ask us to show, correct or delete the information we hold about you by writing to the address below.",
        ],
      ]}
    />
  ),
});
