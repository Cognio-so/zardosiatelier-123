import { SiteShell } from "@/components/site/SiteShell";
import { ClosingCta, FaqList, Figure, Intro, Section } from "@/components/site/Blocks";
import { expertise, type ProductPage } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export function productHead(page: ProductPage) {
  const parent = expertise.find((item) => item.slug === page.parent)!;
  return pageHead({
    title: page.seoTitle,
    description: page.seoDescription,
    path: page.path,
    crumbs: [
      { name: "Expertise", path: "/expertise" },
      { name: parent.name, path: `/expertise/${parent.slug}` },
      { name: page.name, path: page.path },
    ],
  });
}

export function ProductPageView({ page }: { page: ProductPage }) {
  const parent = expertise.find((item) => item.slug === page.parent)!;
  return (
    <SiteShell>
      <Intro
        eyebrow={page.name}
        title={page.heading}
        lead={page.intro}
        crumbs={[
          { label: "Expertise", href: "/expertise" },
          { label: parent.name, href: `/expertise/${parent.slug}` },
        ]}
      />
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            {page.sections.map((section) => (
              <div key={section.title} className="mb-8">
                <h2 className="font-serif !text-3xl">{section.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{section.body}</p>
              </div>
            ))}
          </div>
          <Figure image={page.image} />
        </div>
      </Section>
      <Section tone="sand" title="Questions">
        <FaqList items={page.faqs} />
      </Section>
      <ClosingCta
        ctas={[
          { label: "Request a Sample", href: "/contact?type=sample" },
          { label: "Request a Catalogue", href: "/contact?type=catalogue" },
        ]}
      />
    </SiteShell>
  );
}
