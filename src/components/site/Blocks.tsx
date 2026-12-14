import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { Faq, Image, LinkItem } from "@/lib/site-content";

/** Internal link that accepts a plain href such as "/contact?type=sample" or "/services#sampling". */
export function SmartLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const url = new URL(href, "https://local.invalid");
  return (
    <Link
      to={url.pathname as string}
      search={Object.fromEntries(url.searchParams) as never}
      hash={url.hash.slice(1) || undefined}
      className={className}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

const button =
  "inline-block border px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] transition-colors";

export function Buttons({ items, onDark }: { items: LinkItem[]; onDark?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {items.map((item, index) => (
        <SmartLink
          key={item.label}
          href={item.href}
          className={`${button} ${
            index === 0
              ? "border-gold bg-gold text-ink hover:bg-transparent " +
                (onDark ? "hover:text-ivory" : "hover:text-ink")
              : onDark
                ? "border-ivory/50 text-ivory hover:bg-ivory hover:text-ink"
                : "border-ink/40 text-ink hover:bg-ink hover:text-ivory"
          }`}
        >
          {item.label}
        </SmartLink>
      ))}
    </div>
  );
}

export function Intro({
  eyebrow,
  title,
  lead,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs?: LinkItem[];
  children?: ReactNode;
}) {
  return (
    <header className="bg-ink pb-14 pt-36 text-ivory sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-10">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 text-[12px] uppercase tracking-[0.2em]">
            {[{ label: "Home", href: "/" }, ...crumbs].map((crumb) => (
              <span key={crumb.href}>
                <SmartLink href={crumb.href} className="text-ivory/70 hover:text-gold-soft">
                  {crumb.label}
                </SmartLink>
                <span className="mx-2 text-ivory/40">/</span>
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow !text-gold-soft">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-balance font-serif text-ivory">{title}</h1>
        {lead && <p className="mt-6 max-w-3xl leading-relaxed text-ivory/85">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = "ivory",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  tone?: "ivory" | "sand" | "ink";
  children?: ReactNode;
}) {
  const tones = { ivory: "bg-ivory text-ink", sand: "bg-linen text-ink", ink: "bg-ink text-ivory" };
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${tones[tone]}`}>
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-10">
        {eyebrow && (
          <p className={`eyebrow ${tone === "ink" ? "!text-gold-soft" : ""}`}>{eyebrow}</p>
        )}
        {title && (
          <h2 className={`mt-3 text-balance font-serif ${tone === "ink" ? "text-ivory" : ""}`}>
            {title}
          </h2>
        )}
        {lead && (
          <p
            className={`mt-5 max-w-3xl leading-relaxed ${tone === "ink" ? "text-ivory/85" : "text-ink-soft"}`}
          >
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function Figure({ image, className = "" }: { image: Image; className?: string }) {
  return (
    <figure className={className}>
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className={`aspect-[4/3] w-full ${image.contain ? "bg-ink object-contain" : "object-cover"}`}
      />
      {image.concept && (
        <figcaption className="mt-2 text-[12px] uppercase tracking-[0.18em] opacity-70">
          Inspiration image
        </figcaption>
      )}
    </figure>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="mt-8">
      {items.map((faq) => (
        <details key={faq.q} className="border-b border-ink/15 py-5">
          <summary className="cursor-pointer font-serif text-2xl">{faq.q}</summary>
          <p className="max-w-[70ch] pt-3 leading-relaxed text-ink-soft">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ClosingCta({
  title = "Have a design in mind?",
  body = "Developing a collection or exploring a new textile application? We would love to discover what we can create together.",
  ctas = [{ label: "Start Your Project", href: "/contact?type=project" }],
}: {
  title?: string;
  body?: string;
  ctas?: LinkItem[];
}) {
  return (
    <Section tone="ink" title={title} lead={body}>
      <Buttons items={ctas} onDark />
    </Section>
  );
}
