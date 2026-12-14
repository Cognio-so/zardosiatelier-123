import { expertise, services, techniques } from "./site-content";

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Expertise",
    href: "/expertise",
    children: expertise.map((item) => ({ label: item.name, href: `/expertise/${item.slug}` })),
  },
  {
    label: "Craftsmanship",
    href: "/craftsmanship",
    children: techniques.map((item) => ({ label: item.name, href: `/craftsmanship#${item.id}` })),
  },
  {
    label: "Atelier Services",
    href: "/services",
    children: services.map((item) => ({ label: item.name, href: `/services#${item.id}` })),
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerGroups = [
  { label: "Explore", links: navItems.map(({ label, href }) => ({ label, href })) },
  {
    label: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Shipping Policy", href: "/shipping" },
      { label: "Sitemap", href: "/site-map" },
    ],
  },
];
