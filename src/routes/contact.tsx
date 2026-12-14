import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteShell } from "@/components/site/SiteShell";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Intro, Section } from "@/components/site/Blocks";
import { getSettings } from "@/lib/admin-data";
import { CONTACT_EMAIL, INQUIRY_TYPES } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

const PRESETS: Record<string, string> = {
  project: INQUIRY_TYPES[0],
  sample: INQUIRY_TYPES[1],
  catalogue: INQUIRY_TYPES[2],
};

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { type?: string } =>
    typeof search.type === "string" ? { type: search.type } : {},
  head: () =>
    pageHead({
      title: "Start Your Embroidery Project | Zardosi Atelier",
      description:
        "Share your artwork, product requirements or ideas. Enquire about bespoke hand embroidery, chargeable sampling, the B2B catalogue and international delivery.",
      path: "/contact",
      crumbs: [{ name: "Contact", path: "/contact" }],
    }),
  component: ContactPage,
});

function ContactPage() {
  const { type } = Route.useSearch();
  const { data: settings } = useQuery({
    queryKey: ["settings-public"],
    queryFn: () => getSettings(),
    staleTime: 0,
  });

  const email = settings?.email || CONTACT_EMAIL;
  const phone = settings?.phone || "8826023527";
  const whatsapp = (settings?.whatsappNumber || phone).replace(/\D/g, "");
  const whatsappNumber = whatsapp.length === 10 ? `91${whatsapp}` : whatsapp;
  const address = settings?.address || "Ghaziabad";

  return (
    <SiteShell>
      <Intro
        eyebrow="Contact"
        title="Your Vision Starts Here."
        lead="Whether you are developing a new collection, exploring embroidery techniques or searching for a specialist craftsmanship partner, we would love to hear from you. Share your creative vision, product requirements or initial ideas with our team."
      />
      <Section>
        <div className="space-y-6 lg:-mt-10">
          <div className="grid gap-6 border-b border-gold/50 pb-5 sm:grid-cols-3">
            <div>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${email}`} className="mt-2 inline-block break-all underline">
                {email}
              </a>
            </div>
            <div>
              <p className="eyebrow">Phone / WhatsApp</p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block underline"
              >
                +91 88260 23527
              </a>
            </div>
            <div>
              <p className="eyebrow">Address</p>
              <p className="mt-2">{address}</p>
            </div>
          </div>
          <EnquiryForm key={type ?? "default"} defaultType={PRESETS[type ?? ""]} />
        </div>
      </Section>
    </SiteShell>
  );
}
