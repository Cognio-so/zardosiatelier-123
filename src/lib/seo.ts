export const SITE_URL = "https://www.zardosiatelier.com";

export const SEO_TITLE = "Luxury Hand Embroidery Manufacturer India | Zardosi Atelier";

export const SEO_DESCRIPTION =
  "Luxury hand embroidery and bespoke embellishments for global fashion brands, accessories and decorative textiles. Custom sampling and worldwide delivery from India.";

export const SEO_KEYWORDS = [
  "Zardosi Atelier",
  "Hand Embroidery",
  "Bespoke Embellishment",
  "Zardozi Embroidery",
  "Aari Embroidery",
  "Couture Embroidery",
  "Embroidered Accessories",
  "Decorative Textile Embroidery",
];

type Crumb = { name: string; path: string };

type PageHeadInput = {
  title: string;
  description: string;
  path: string;
  crumbs?: Crumb[];
  noIndex?: boolean;
};

/** Title, description, canonical, social tags and breadcrumb data for one page. */
export function pageHead({ title, description, path, crumbs = [], noIndex }: PageHeadInput) {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const trail = crumbs.length ? [{ name: "Home", path: "/" }, ...crumbs] : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noIndex ? [{ name: "robots", content: "noindex,follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: trail.length
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: trail.map((crumb, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: crumb.name,
                item: `${SITE_URL}${crumb.path}`,
              })),
            }),
          },
        ]
      : [],
  };
}
