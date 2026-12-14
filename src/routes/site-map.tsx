import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { Intro, Section, SmartLink } from "@/components/site/Blocks";
import { expertise, productPages } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";
import { footerGroups } from "@/lib/navigation";

export const Route = createFileRoute("/site-map")({
  head: () =>
    pageHead({
      title: "Sitemap | Zardosi Atelier",
      description: "All pages on the Zardosi Atelier website.",
      path: "/site-map",
    }),
  component: SiteMapPage,
});

const groups = [
  ...footerGroups,
  {
    label: "Expertise",
    links: expertise.map((item) => ({ label: item.name, href: `/expertise/${item.slug}` })),
  },
  {
    label: "Products",
    links: Object.values(productPages).map((page) => ({ label: page.name, href: page.path })),
  },
];

function SiteMapPage() {
  return (
    <SiteShell>
      <Intro eyebrow="Navigate" title="Sitemap" />
      <Section>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.label}>
              <h2 className="font-serif !text-2xl">{group.label}</h2>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SmartLink href={link.href} className="underline-offset-4 hover:underline">
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
