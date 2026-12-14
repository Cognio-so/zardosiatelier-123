import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { Buttons, ClosingCta, Figure, Intro, Section } from "@/components/site/Blocks";
import { pageHead } from "@/lib/seo";
import artisan from "@/assets/about-hero.webp";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Our Embroidery Atelier, Est. 2002 | Zardosi Atelier",
      description:
        "Founded in 2002 by Shalini and Sajal Jain, Zardosi Atelier brings together 30+ skilled artisans, heritage embroidery techniques and contemporary design.",
      path: "/about",
      crumbs: [{ name: "About", path: "/about" }],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <Intro eyebrow="About" title="A Heritage of Craft. A Vision for the Future." />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5 leading-relaxed text-ink-soft">
            <p>
              Founded in 2002 by Shalini and Sajal Jain, Zardosi Atelier was established with an
              appreciation for the extraordinary artistry of Indian hand embroidery. Today, our
              atelier brings together heritage techniques, contemporary design and bespoke
              development.
            </p>
            <p>
              We believe true luxury lies in the details: the patience of an artisan, thoughtful
              material selection and the individuality of something made by hand. Our team of more
              than 30 skilled artisans works across traditional and contemporary embroidery
              techniques. Rooted in India, our creative outlook extends beyond borders.
            </p>
            <Buttons
              items={[
                { label: "Discover Our Craftsmanship", href: "/craftsmanship" },
                { label: "Start Your Project", href: "/contact?type=project" },
              ]}
            />
          </div>
          <Figure
            image={{
              src: artisan,
              alt: "Hands embroidering a gold motif on a frame",
              concept: true,
            }}
          />
        </div>
      </Section>
      <ClosingCta />
    </SiteShell>
  );
}
