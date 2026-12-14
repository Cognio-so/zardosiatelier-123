import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Buttons, ClosingCta, FaqList, Figure, Section, SmartLink } from "@/components/site/Blocks";
import { expertise, faqs, journey, services, techniques, trustPoints } from "@/lib/site-content";
import { pageHead, SEO_DESCRIPTION, SEO_TITLE } from "@/lib/seo";
import heroEmbroidery from "@/assets/hero-embroidery.webp";
import heroEmbroideryAvif from "@/assets/hero-embroidery.avif";
import heroEmbroiderySmall from "@/assets/hero-embroidery-720.webp";
import heroEmbroiderySmallAvif from "@/assets/hero-embroidery-720.avif";
import velvet from "@/assets/inspiration/hero-velvet.webp";
import materials from "@/assets/inspiration/atelier-materials.webp";
import heroVideo from "@/assets/hero-video-720.mp4";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title: SEO_TITLE, description: SEO_DESCRIPTION, path: "/" }),
  component: HomePage,
});

function HomePage() {
  const [videoSrc, setVideoSrc] = useState<string>();
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const load = () => setVideoSrc(heroVideo);
    if (document.readyState === "complete") {
      load();
      return;
    }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  return (
    <SiteShell>
      <section className="za-hero">
        <picture className="za-hero__poster" aria-hidden="true">
          <source
            type="image/avif"
            srcSet={`${heroEmbroiderySmallAvif} 720w, ${heroEmbroideryAvif} 1400w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${heroEmbroiderySmall} 720w, ${heroEmbroidery} 1400w`}
            sizes="100vw"
          />
          <img
            src={heroEmbroidery}
            alt=""
            width={1400}
            height={788}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        {/* The video starts after page load so it cannot compete with the first paint. */}
        <video
          className={`za-hero__bg-video${videoReady ? " za-hero__bg-video--ready" : ""}`}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
        />
        <div className="za-hero__overlay" />

        <div className="za-hero__card">
          <div className="za-hero__gold-line" />
          <p className="za-hero__eyebrow">Hand Embroidery Atelier · India</p>
          <h1 className="za-hero__heading">
            <span className="za-hero__heading-line za-hero__heading-line--major">
              Exceptional Craftsmanship.
            </span>{" "}
            <span className="za-hero__heading-line za-hero__heading-line--minor">
              Made for <em className="za-hero__heading-em">Exceptional</em> Brands.
            </span>
          </h1>
          <p className="za-hero__desc">
            A luxury hand embroidery and embellishment atelier bringing creative visions to life
            through bespoke craftsmanship across fashion, couture, accessories and decorative
            textiles.
          </p>
          <div className="za-hero__btns">
            <Link to="/contact" className="za-hero__btn za-hero__btn--primary">
              Start Your Project
              <ArrowUpRight className="za-hero__btn-icon" strokeWidth={2.2} />
            </Link>
            <Link to="/portfolio" className="za-hero__btn za-hero__btn--secondary">
              Explore Our Work
            </Link>
          </div>
        </div>

        <div className="za-hero__ticker">
          <span>Established 2002</span>
          <span className="za-hero__ticker-dot" />
          <span>30+ Skilled Artisans</span>
          <span className="za-hero__ticker-dot" />
          <span>Bespoke Development</span>
          <span className="za-hero__ticker-dot" />
          <span>Worldwide Delivery</span>
        </div>
      </section>

      <Section eyebrow="Our atelier" title="Rooted in Heritage. Limitless in Expression.">
        <div className="mt-6 grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-5 leading-relaxed text-ink-soft">
            <p>
              At Zardosi Atelier, we bring the timeless artistry of Indian hand embroidery into the
              world of contemporary luxury design. Established in 2002, our atelier brings together
              skilled artisans, specialist embroidery techniques and thoughtful creative development
              to transform ideas into exceptional handcrafted expressions.
            </p>
            <p>
              Our craftsmanship transcends categories, cultures and borders. From intricate couture
              embellishments and contemporary fashion accessories to decorative textiles and bespoke
              artistic applications, we explore the extraordinary possibilities of hand embroidery.
            </p>
            <p>
              We collaborate with fashion houses, independent designers, luxury brands and creative
              businesses worldwide, developing embroidery that reflects their individual aesthetic
              and creative vision.
            </p>
          </div>
          <Figure
            image={{ src: velvet, alt: "Gold floral embroidery on maroon velvet", concept: true }}
          />
        </div>
        <Buttons items={[{ label: "Discover Our Story", href: "/about" }]} />
      </Section>

      <Section
        tone="sand"
        eyebrow="Expertise"
        title="One Craft. Infinite Possibilities."
        lead="Explore the versatility of our craft across fashion, accessories, interiors and beyond. Every project is developed around your creative direction."
      >
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item) => (
            <li key={item.slug}>
              <SmartLink href={`/expertise/${item.slug}`} className="group block">
                <Figure image={item.image} />
                <h3 className="mt-4 font-serif group-hover:underline">{item.name}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{item.summary}</p>
              </SmartLink>
            </li>
          ))}
        </ul>
        <Buttons items={[{ label: "Explore Our Expertise", href: "/expertise" }]} />
      </Section>

      <Section
        tone="ink"
        eyebrow="Craftsmanship"
        title="An Art Form. A Legacy. A Language of Detail."
        lead="Our artisans combine traditional and contemporary embroidery techniques with carefully selected materials to create distinctive texture, dimension and expression."
      >
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {techniques.map((technique) => (
            <li key={technique.id} className="border border-gold/40">
              <SmartLink
                href={`/craftsmanship#${technique.id}`}
                className="block h-full p-6 hover:bg-ivory/10"
              >
                <h3 className="font-serif text-ivory">{technique.name}</h3>
                <p className="mt-2 leading-relaxed text-ivory/80">{technique.teaser}</p>
              </SmartLink>
            </li>
          ))}
        </ul>
        <Buttons items={[{ label: "Explore Our Craftsmanship", href: "/craftsmanship" }]} onDark />
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Atelier services</p>
            <h2 className="mt-3 text-balance font-serif">Your Vision. Our Artistry.</h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Exceptional designs deserve exceptional execution. We support creative teams through
              artwork interpretation, material selection, sampling, hand embroidery production and
              quality inspection. Selected product construction and finishing can be arranged
              according to project feasibility.
            </p>
          </div>
          <Figure
            image={{
              src: materials,
              alt: "Metallic threads and beads beside embroidered net",
              concept: true,
            }}
          />
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.id} className="border border-gold/50">
              <SmartLink
                href={`/services#${service.id}`}
                className="block h-full p-6 font-serif text-2xl hover:bg-linen"
              >
                {service.name}
              </SmartLink>
            </li>
          ))}
        </ul>
        <Buttons items={[{ label: "Explore Our Atelier Services", href: "/services" }]} />
      </Section>

      <Section tone="sand" title="A Seamless Journey from Idea to Execution.">
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <li key={step} className="bg-ivory p-6">
              <span className="font-serif text-3xl">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-3 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Portfolio"
        title="A Study in Detail."
        lead="A curated selection of our work, showcasing the possibilities of hand embroidery across materials, techniques and creative applications."
      >
        <Buttons items={[{ label: "View Our Portfolio", href: "/portfolio" }]} />
      </Section>

      <Section
        tone="sand"
        title="A Partner Beyond Production."
        lead="Every brand has a distinct creative identity and commercial vision. Our approach combines specialist craftsmanship, collaborative development, flexible quantities and careful execution to create embroidery that is distinctly yours."
      >
        <ul className="mt-8 flex flex-wrap gap-3">
          {trustPoints.map((point) => (
            <li key={point} className="border border-gold bg-ivory px-5 py-3">
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Crafted by Hands. Defined by Heart."
        lead="Behind every exceptional piece is an artisan whose skill, patience and dedication transform materials into something extraordinary. Our team brings together heritage techniques and evolving design perspectives to celebrate handcrafted artistry in contemporary design."
      >
        <Buttons items={[{ label: "Meet Our Atelier", href: "/about" }]} />
      </Section>

      <Section
        tone="sand"
        title="Discover Our Craftsmanship."
        lead="Explore a curated selection of embroidery techniques, handcrafted accessories and bespoke development possibilities."
      >
        <Buttons
          items={[{ label: "Request Our B2B Catalogue", href: "/contact?type=catalogue" }]}
        />
      </Section>

      <Section eyebrow="Questions" title="Frequently asked questions">
        <FaqList items={faqs} />
      </Section>

      <ClosingCta />
    </SiteShell>
  );
}
