import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { Buttons, ClosingCta, Figure, Intro, Section } from "@/components/site/Blocks";
import { techniques } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/craftsmanship")({
  head: () =>
    pageHead({
      title: "Hand Embroidery Techniques: Zardozi, Aari & More | Zardosi Atelier",
      description:
        "Zardozi, Aari, beadwork, sequins, crystal and pearl, Resham and Zari, and 3D embroidery, developed to your artwork and materials.",
      path: "/craftsmanship",
      crumbs: [{ name: "Craftsmanship", path: "/craftsmanship" }],
    }),
  component: CraftsmanshipPage,
});

function CraftsmanshipPage() {
  return (
    <SiteShell>
      <Intro
        eyebrow="Craftsmanship"
        title="Centuries of tradition. Contemporary possibilities."
        lead="Hand embroidery is an artistic language expressed through texture, colour, movement and meticulous detail. We help designers select techniques and materials suited to their creative vision and intended application."
      />
      {techniques.map((technique, index) => (
        <Section key={technique.id} id={technique.id} tone={index % 2 ? "sand" : "ivory"}>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className={index % 2 ? "lg:order-2" : ""}>
              <h2 className="font-serif">{technique.name}</h2>
              <p className="mt-5 leading-relaxed text-ink-soft">{technique.body}</p>
              <p className="mt-4 leading-relaxed text-ink-soft">
                We develop each design according to your artwork, materials and technical
                requirements.
              </p>
              <Buttons
                items={[
                  { label: "Request Custom Development", href: "/contact?type=project" },
                  ...(technique.gallery
                    ? [{ label: `View ${technique.name} work`, href: technique.gallery }]
                    : []),
                ]}
              />
            </div>
            <Figure image={technique.image} />
          </div>
        </Section>
      ))}
      <ClosingCta />
    </SiteShell>
  );
}
