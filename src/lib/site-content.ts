// Publishable copy from the December 2026 website brief. Edit wording here.
import couture from "@/assets/inspiration/couture-detail.webp";
import drapery from "@/assets/category-hero.webp";
import fashion from "@/assets/resham-zari-card-opt.webp";
import occasionwear from "@/assets/inspiration/occasionwear.webp";
import accessories from "@/assets/inspiration/embroidered-pouch.webp";
import interiors from "@/assets/inspiration/interior-cushion.webp";
import motifs from "@/assets/inspiration/floral-applique.webp";
import creative from "@/assets/pearl-work-page-3.jpeg";
import zardozi from "@/assets/zardozi-paisley-opt.webp";
import aari from "@/assets/technique-aari.webp";
import beadwork from "@/assets/inspiration/goldwork.webp";
import sequins from "@/assets/sequin-3-opt.webp";
import crystal from "@/assets/crystal-1-opt.webp";
import resham from "@/assets/resham-zari-page-5.jpeg";
import threeD from "@/assets/technique-3d-new.webp";

export const CONTACT_EMAIL = "zardosiatelier@gmail.com";

export const INQUIRY_TYPES = [
  "Start a project",
  "Request a sample",
  "Request the B2B catalogue",
  "Private-label accessories",
  "General enquiry",
];

export type Image = { src: string; alt: string; concept?: boolean; contain?: boolean };
export type LinkItem = { label: string; href: string };

export type Expertise = {
  slug: string;
  name: string;
  summary: string;
  heading: string;
  body: string[];
  applications: string;
  ctas: LinkItem[];
  related: LinkItem[];
  image: Image;
  seoTitle: string;
  seoDescription: string;
};

const sample = { label: "Request an Embroidery Sample", href: "/contact?type=sample" };
const catalogue = { label: "Request a Catalogue", href: "/contact?type=catalogue" };

export const expertise: Expertise[] = [
  {
    slug: "couture-bridal",
    name: "Couture & Bridal",
    summary: "Intricate embroidery for bridal gowns, eveningwear and couture collections.",
    heading: "Extraordinary Embroidery for Extraordinary Fashion.",
    body: [
      "Bespoke hand embroidery developed for couture houses, bridalwear designers and luxury fashion brands. We translate intricate artwork into embroidered surfaces that complement the silhouette, movement and character of a garment.",
      "Working with your artwork, patterns and technical specifications, we develop embroidery for integration into your garment construction process.",
    ],
    applications:
      "Bridal gown embroidery, eveningwear, couture fabric panels, bodice, sleeve and skirt panels, embroidered mesh, crystal and pearl embellishments, dimensional flowers, placement and all-over embroidery, appliqués.",
    ctas: [sample],
    related: [],
    image: {
      src: couture,
      alt: "Gold floral embroidery with pearls on sheer fabric",
      concept: true,
    },
    seoTitle: "Couture & Bridal Hand Embroidery Supplier | Zardosi Atelier",
    seoDescription:
      "Bespoke couture and bridal hand embroidery on fabric panels for fashion houses and bridalwear designers. Sampling and worldwide delivery from India.",
  },
  {
    slug: "fashion-occasionwear",
    name: "Fashion & Occasionwear",
    summary:
      "Bespoke embellishments for dresses, kaftans, abayas and contemporary or traditional silhouettes.",
    heading: "Craftsmanship Across Cultures.",
    body: [
      "Fashion is a reflection of individuality, culture and creative expression. We develop bespoke hand embroidery for diverse fashion applications, adapting traditional craftsmanship to contemporary design perspectives from around the world.",
      "We develop embroidery around your preferred silhouettes, fabrics, colour palettes and creative direction. From understated detailing to richly embellished surfaces, each project is approached according to its intended application.",
    ],
    applications:
      "Contemporary womenswear, dresses, Moroccan kaftans and Takchitas, abayas, modest fashion, resortwear, eveningwear, Indian attire, festive collections and statement garments.",
    ctas: [{ label: "Discuss Your Collection", href: "/contact?type=project" }],
    related: [{ label: "Kaftan embroidery", href: "/kaftan-embroidery" }],
    image: { src: occasionwear, alt: "Embroidered occasionwear jackets on hangers", concept: true },
    seoTitle: "Custom Fashion & Kaftan Embroidery | Zardosi Atelier",
    seoDescription:
      "Bespoke hand embroidery for dresses, kaftans, abayas and occasionwear. Custom sampling for designers and brands, with worldwide delivery from India.",
  },
  {
    slug: "fashion-accessories",
    name: "Fashion Accessories",
    summary: "Handcrafted headbands, bag embellishments, pouches and bespoke accessories.",
    heading: "Small Details. Extraordinary Character.",
    body: [
      "Distinctive accessories have the power to define an entire collection. Our atelier develops bespoke hand embroidery and selected handcrafted accessories for fashion brands, independent designers and luxury accessory labels.",
      "Selected accessories can be developed as finished products with customised materials, colourways and private-label options.",
    ],
    applications:
      "Embroidered headbands, hair accessories, handbag and clutch panels, pouches, decorative textile bags, potli bags, motifs and decorative components.",
    ctas: [catalogue, { label: "Discuss Your Design", href: "/contact?type=project" }],
    related: [{ label: "Embroidered headbands", href: "/embroidered-headbands" }],
    image: {
      src: accessories,
      alt: "Gold embroidered potli pouch with pearl tassels",
      concept: true,
      contain: true,
    },
    seoTitle: "Custom Embroidered Fashion Accessories | Zardosi Atelier",
    seoDescription:
      "Custom hand-embroidered headbands, bag panels, pouches and potli bags with private-label options. Sampling and worldwide delivery from India.",
  },
  {
    slug: "interiors-decorative-textiles",
    name: "Interiors & Decorative Textiles",
    summary: "Explore embroidery for drapery, cushions and decorative fabrics.",
    heading: "Where Craftsmanship Meets Interior Design.",
    body: [
      "Hand embroidery can transform textiles into distinctive artistic expressions, bringing texture, dimension and individuality to interior spaces. We welcome collaborations with interior designers, textile brands and creative studios to develop decorative embroidered elements.",
      "Each project is assessed according to artwork, fabric, dimensions, repeat patterns, intended use and technical feasibility. From subtle detailing to statement textiles, we welcome the opportunity to explore new creative possibilities.",
    ],
    applications:
      "Potential applications: curtain and drapery embroidery, cushion panels, textile wallcoverings, decorative upholstery panels, home textile embellishments, borders, textile artworks and dimensional motifs.",
    ctas: [{ label: "Discuss Your Interior Textile Project", href: "/contact?type=project" }],
    related: [{ label: "Curtain embroidery", href: "/curtain-embroidery" }],
    image: { src: interiors, alt: "Floral embroidered ivory cushion", concept: true },
    seoTitle: "Bespoke Decorative Textile & Curtain Embroidery | Zardosi Atelier",
    seoDescription:
      "Hand embroidery for drapery, cushion panels, wallcoverings and textile artworks, assessed project by project for interior designers and textile brands.",
  },
  {
    slug: "appliques-motifs-trims",
    name: "Appliqués, Motifs & Trims",
    summary: "Decorative elements, borders and dimensional embellishments.",
    heading: "Extraordinary Details. Infinite Applications.",
    body: [
      "Bespoke hand-embroidered appliqués, motifs, borders and decorative elements for fashion, accessories, interiors and specialised textile applications. From delicate botanical motifs to sculptural three-dimensional embellishments, every element can be developed around your artwork, dimensions, colour palette and materials.",
    ],
    applications: "Appliqués, motifs, borders, trims and dimensional decorative elements.",
    ctas: [{ label: "Share Your Artwork", href: "/contact?type=project" }],
    related: [],
    image: {
      src: motifs,
      alt: "Dimensional pink flower appliqués with pearls and gold leaves",
      concept: true,
    },
    seoTitle: "Custom Hand Embroidered Appliqués & Trims | Zardosi Atelier",
    seoDescription:
      "Hand-embroidered appliqués, motifs and borders made to your artwork, size and colour palette. Custom sampling and international delivery.",
  },
  {
    slug: "bespoke-creative-projects",
    name: "Bespoke Creative Projects",
    summary: "Specialised embroidery for unconventional concepts.",
    heading: "Beyond the Expected.",
    body: [
      "Some of the most extraordinary creations begin with an unconventional idea. We welcome collaborations with designers, artists and creative studios exploring experimental surfaces, unfamiliar materials and new product categories.",
      "Each project is assessed individually to identify suitable techniques and development possibilities.",
    ],
    applications: "Experimental surfaces, unfamiliar materials and new product categories.",
    ctas: [{ label: "Share Your Creative Vision", href: "/contact?type=project" }],
    related: [],
    image: { src: creative, alt: "Beaded and sequinned motifs on pale blue fabric" },
    seoTitle: "Bespoke Creative Textile Embroidery | Zardosi Atelier",
    seoDescription:
      "Embroidery development for artists and studios exploring experimental surfaces, unusual materials and new product categories.",
  },
];

export const techniques = [
  {
    id: "zardozi",
    name: "Zardozi",
    teaser: "Rich metallic textures and dimensional detailing.",
    body: "Rich in heritage and remarkable in detail, Zardozi uses metallic threads, Dabka, Nakshi and decorative materials to create intricate textures ranging from delicate accents to dimensional surfaces.",
    gallery: "/zardozi",
    image: { src: zardozi, alt: "Gold Zardozi paisley with a red stone" },
  },
  {
    id: "aari",
    name: "Aari",
    teaser: "Fluid, precise embroidery and delicate artistic expression.",
    body: "Using a specialised hooked needle, artisans create fine flowing stitches and intricate patterns incorporating threads, beads and sequins.",
    image: { src: aari, alt: "Fine Aari motif on ivory silk", concept: true },
  },
  {
    id: "beadwork",
    name: "Beadwork",
    teaser: "Meticulous placement creating texture and depth.",
    body: "Meticulous placement of seed beads, glass beads and Cutdana creates distinctive patterns and textures. Colour, density and placement can be customised.",
    image: { src: beadwork, alt: "Goldwork with crystals and pearl drops", concept: true },
  },
  {
    id: "sequins",
    name: "Sequins",
    teaser: "Refined shimmer and movement.",
    body: "Varied sequin shapes, sizes and finishes introduce shimmer and movement, from understated accents to dramatic surfaces.",
    gallery: "/sequin",
    image: { src: sequins, alt: "Pink and green sequin flowers" },
  },
  {
    id: "crystal-pearl",
    name: "Crystal & Pearl",
    teaser: "Luminous, intricate embellishment.",
    body: "Carefully selected crystals and pearls create luminous details, balanced around the intended application.",
    gallery: "/crystal-stone",
    image: { src: crystal, alt: "Purple crystal scrollwork on pale silk" },
  },
  {
    id: "resham-zari",
    name: "Resham & Zari",
    teaser: "Expressive threadwork and metallic detailing.",
    body: "Fine threadwork and metallic detailing create expressive colour, floral patterns and intricate surfaces.",
    gallery: "/resham-zari",
    image: { src: resham, alt: "Black and gold embroidered bird motif" },
  },
  {
    id: "3d-embroidery",
    name: "3D Embroidery & Appliqué",
    teaser: "Sculptural forms and layered textures.",
    body: "Layered materials, beads, threads and individually developed elements create sculptural form and texture beyond the surface.",
    image: { src: threeD, alt: "Raised crystal and pearl floral embroidery", concept: true },
  },
];

export const services = [
  {
    id: "design-development",
    name: "Design & Embroidery Development",
    body: "Share your sketches, references or tech packs. We assess artwork, pattern placement, materials, proportions and embroidery techniques to translate your vision into a workable design.",
  },
  {
    id: "material-sourcing",
    name: "Material & Fabric Sourcing",
    body: "We assist with sourcing silk, organza, net, velvet, jacquard, beads, sequins, crystals, pearls, threads and specialist metallic materials. Client-supplied materials can be assessed for suitability.",
  },
  {
    id: "sampling",
    name: "Sampling & Prototyping",
    body: "We review specifications, confirm charges and timelines, develop an initial sample and incorporate agreed refinements. Initial samples typically take 3–5 working days, subject to complexity and material availability.",
  },
  {
    id: "production",
    name: "Bespoke Embroidery Production",
    body: "Following sample approval and agreed advance payment, our artisans produce embroidery on fabric panels, motifs and decorative components according to agreed specifications.",
  },
  {
    id: "product-development",
    name: "Selected Product Development",
    body: "While our core expertise lies in bespoke hand embroidery, we also offer cutting, stitching, assembly and finishing for selected garment silhouettes, accessories and textile-based products. Each project is assessed individually. For specialised garment construction, we supply embroidered panels or components for integration by your preferred manufacturing partner.",
  },
  {
    id: "private-label",
    name: "Private-Label Accessories",
    body: "We develop selected handcrafted accessories around your brand identity, with custom colourways, embroidery, sampling and agreed labelling and packaging.",
  },
  {
    id: "quality-control",
    name: "Quality Control & Finishing",
    body: "We inspect embroidery placement, material consistency, attachment, workmanship and finishing against approved samples. Handmade variations and specific tolerances are discussed during development.",
  },
  {
    id: "international-delivery",
    name: "International Delivery",
    body: "Orders are carefully packed and dispatched through agreed shipping partners, including DHL Express. Shipping costs are assessed separately; customs and destination charges depend on applicable regulations and agreed terms.",
  },
];

export const journey = [
  "Share your sketches, references, tech packs or creative concepts.",
  "Review materials, embroidery techniques and technical feasibility.",
  "Develop an initial sample and agree refinements.",
  "Approve sample, specifications, quotation and advance payment.",
  "Produce embroidered panels or selected finished products; inspect against agreed specifications.",
  "Pack and dispatch through agreed international shipping partners.",
];

export const trustPoints = [
  "Heritage since 2002",
  "Specialist artisans",
  "Bespoke development",
  "Flexible order quantities",
  "Collaborative sampling",
  "Confidential handling of artwork",
  "International delivery",
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Do you work internationally?",
    a: "Yes, we welcome projects from brands, designers and creative businesses worldwide.",
  },
  {
    q: "Can you develop my own designs?",
    a: "Yes. Share artwork, references or technical specifications for assessment.",
  },
  {
    q: "What is your MOQ?",
    a: "Quantities are assessed individually according to complexity and materials.",
  },
  {
    q: "How long does sampling take?",
    a: "Initial samples typically take 3–5 working days, subject to complexity and availability. Sampling is chargeable.",
  },
  {
    q: "Do you offer complete garment construction?",
    a: "Our core expertise is hand embroidery on fabric panels before assembly. Selected garment and accessory construction is assessed individually.",
  },
  {
    q: "Can you embroider finished garments?",
    a: "Our process is designed for fabric panels before construction, rather than finished garments.",
  },
  { q: "Can you source materials?", a: "Yes, subject to suitability and availability." },
  {
    q: "Do you ship internationally?",
    a: "Yes, via agreed shipping partners including DHL Express. Shipping is charged separately.",
  },
];

export type ProductPage = {
  path: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  heading: string;
  intro: string;
  sections: { title: string; body: string }[];
  faqs: Faq[];
  parent: string;
  image: Image;
};

export const productPages: Record<string, ProductPage> = {
  headbands: {
    path: "/embroidered-headbands",
    name: "Embroidered Headbands",
    seoTitle: "Custom Embroidered Headband Manufacturer | Zardosi Atelier",
    seoDescription:
      "Custom hand-embroidered headbands for fashion brands and accessory labels: your colourways, materials and private-label options. Sampling from India.",
    heading: "Headbands Made Around Your Collection.",
    intro:
      "Embroidered headbands are one of the finished accessories our atelier supports. We develop them for fashion brands, independent designers and accessory labels.",
    sections: [
      {
        title: "What you can customise",
        body: "Artwork, base fabric, colourway and embellishment, including threadwork, beads, sequins, crystals and pearls. Private-label options cover agreed labelling and packaging.",
      },
      {
        title: "What to send us",
        body: "A reference image or sketch, the width and shape you have in mind, preferred fabric and colours, estimated quantity and the date you need it.",
      },
      {
        title: "Sampling and production",
        body: "Initial samples typically take 3–5 working days, subject to complexity and material availability. Sampling is chargeable. Production begins after sample approval and the agreed advance. There is no fixed MOQ; each order is quoted individually.",
      },
    ],
    faqs: [faqs[2], faqs[6], faqs[7]],
    parent: "fashion-accessories",
    image: { src: creative, alt: "Beaded embroidery detail of the kind used on accessories" },
  },
  kaftan: {
    path: "/kaftan-embroidery",
    name: "Kaftan Embroidery",
    seoTitle: "Custom Kaftan & Takchita Embroidery | Zardosi Atelier",
    seoDescription:
      "Hand embroidery for Moroccan kaftans and Takchitas, developed on fabric panels to your patterns, palette and placement. Sampling and worldwide delivery.",
    heading: "Ornamental Richness for Kaftans and Takchitas.",
    intro:
      "We develop hand embroidery for Moroccan kaftans, Takchitas and related silhouettes, working from your patterns and creative direction.",
    sections: [
      {
        title: "Embroidery on panels, before assembly",
        body: "Neckline, placket, sleeve, border and all-over embroidery is worked on fabric panels and then assembled by you or your manufacturing partner. We do not embroider finished garments.",
      },
      {
        title: "What to send us",
        body: "Graded pattern pieces with placement marked, artwork or references, base fabric, colour palette, quantity range and timeline.",
      },
      {
        title: "Techniques",
        body: "Zardozi, Aari, beadwork, sequins, crystal and pearl, Resham and Zari can be used alone or combined, according to the fabric and intended wear.",
      },
    ],
    faqs: [faqs[5], faqs[3], faqs[2]],
    parent: "fashion-occasionwear",
    image: { src: fashion, alt: "Velvet cape with embroidered floral borders" },
  },
  curtains: {
    path: "/curtain-embroidery",
    name: "Curtain & Drapery Embroidery",
    seoTitle: "Bespoke Curtain & Drapery Embroidery | Zardosi Atelier",
    seoDescription:
      "Hand-embroidered curtain and drapery elements for interior designers and textile brands. Fabric size, handling and end use are assessed before quoting.",
    heading: "Embroidery for Curtains and Drapery.",
    intro:
      "Curtain embroidery is an area we are glad to explore with interior designers and textile brands. Every project starts with a feasibility review.",
    sections: [
      {
        title: "What we confirm before quoting",
        body: "Fabric type and width, finished dimensions, pattern repeat, how the panel will be handled, the durability it needs and how it will be used and cleaned.",
      },
      {
        title: "Possible approaches",
        body: "Borders, placed motifs, repeat patterns, or separately embroidered appliqués that are attached to the drapery by your workroom.",
      },
      {
        title: "What to send us",
        body: "Artwork or references, a drawing with dimensions, the fabric specification, number of panels and your installation date.",
      },
    ],
    faqs: [faqs[1], faqs[3], faqs[6]],
    parent: "interiors-decorative-textiles",
    image: {
      src: drapery,
      alt: "Folded ivory textile with raised floral embroidery",
      concept: true,
    },
  },
};
