import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { ClosingCta, Figure, Intro, Section, SmartLink } from "@/components/site/Blocks";
import { expertise } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/expertise/")({
  head: () =>
    pageHead({
      title: "Bespoke Hand Embroidery & Embellishment | Zardosi Atelier",
      description:
        "Bespoke hand embroidery across couture, fashion, accessories, interiors, appliqués and creative projects. Custom sampling and worldwide delivery from India.",
      path: "/expertise",
      crumbs: [{ name: "Expertise", path: "/expertise" }],
    }),
  component: ExpertisePage,
});

function ExpertisePage() {
  return (
    <SiteShell>
      <Intro
        eyebrow="Expertise"
        title="One Craft. Infinite Possibilities."
        lead="Hand embroidery is a language of creative expression, unrestricted by silhouette, geography or application. We collaborate with designers and brands across diverse industries, translating creative concepts into bespoke embroidered surfaces, intricate embellishments and distinctive handcrafted elements. From the delicate detailing of a bridal collection to the ornamental richness of a Moroccan kaftan, from a statement accessory to an embellished interior textile, our approach is shaped by the individuality of each project."
      />
      <Section>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item) => (
            <li key={item.slug}>
              <SmartLink href={`/expertise/${item.slug}`} className="group block">
                <Figure image={item.image} />
                <h2 className="mt-5 font-serif !text-3xl group-hover:underline">{item.name}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{item.summary}</p>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCta />
    </SiteShell>
  );
}
