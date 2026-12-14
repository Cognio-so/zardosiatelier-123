import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { Buttons, ClosingCta, Figure, Intro, Section, SmartLink } from "@/components/site/Blocks";
import { expertise } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

const find = (slug: string) => expertise.find((item) => item.slug === slug);

export const Route = createFileRoute("/expertise/$slug")({
  loader: ({ params }) => {
    if (!find(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const item = find(params.slug);
    if (!item) return {};
    const path = `/expertise/${item.slug}`;
    return pageHead({
      title: item.seoTitle,
      description: item.seoDescription,
      path,
      crumbs: [
        { name: "Expertise", path: "/expertise" },
        { name: item.name, path },
      ],
    });
  },
  component: ExpertiseDetail,
});

function ExpertiseDetail() {
  const { slug } = Route.useParams();
  const item = find(slug)!;

  return (
    <SiteShell>
      <Intro
        eyebrow={item.name}
        title={item.heading}
        crumbs={[{ label: "Expertise", href: "/expertise" }]}
      />
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            {item.body.map((paragraph) => (
              <p key={paragraph} className="mb-5 leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
            <h2 className="mt-8 font-serif !text-3xl">Applications</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{item.applications}</p>
            {item.related.map((link) => (
              <p key={link.href} className="mt-4">
                <SmartLink href={link.href} className="gold-link underline">
                  {link.label}
                </SmartLink>
              </p>
            ))}
            <Buttons items={item.ctas} />
          </div>
          <Figure image={item.image} />
        </div>
      </Section>
      <ClosingCta />
    </SiteShell>
  );
}
