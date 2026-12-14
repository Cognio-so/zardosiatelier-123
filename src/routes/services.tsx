import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { Buttons, ClosingCta, Figure, Intro, Section } from "@/components/site/Blocks";
import { journey, services } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";
import materials from "@/assets/inspiration/atelier-materials.webp";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead({
      title: "Bespoke Embroidery Development & Production | Zardosi Atelier",
      description:
        "Design development, material sourcing, sampling, hand embroidery production, private-label accessories, quality control and international delivery.",
      path: "/services",
      crumbs: [{ name: "Atelier Services", path: "/services" }],
    }),
  component: ServicesPage,
});

const ctas = [
  { label: "Start Your Project", href: "/contact?type=project" },
  { label: "Request a Sample", href: "/contact?type=sample" },
];

function ServicesPage() {
  return (
    <SiteShell>
      <Intro
        eyebrow="Atelier Services"
        title="Bringing Your Creative Vision to Life."
        lead="We specialise in bespoke hand embroidery and embellishment, supporting creative teams from initial exploration through sampling, production and international delivery."
      >
        <Buttons items={ctas} onDark />
      </Intro>
      <Section>
        <Figure
          className="mx-auto mb-14 max-w-xl"
          image={{
            src: materials,
            alt: "Metallic threads and beads beside embroidered net",
            concept: true,
          }}
        />
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 border-t border-gold pt-6"
            >
              <h2 className="font-serif !text-3xl">{service.name}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{service.body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="sand" eyebrow="How we work" title="A Seamless Journey from Idea to Execution.">
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <li key={step} className="bg-ivory p-6">
              <span className="font-serif text-3xl">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-3 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </Section>
      <ClosingCta ctas={ctas} />
    </SiteShell>
  );
}
