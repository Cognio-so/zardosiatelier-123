import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { pageHead } from "@/lib/seo";
import { ClosingCta, Intro } from "@/components/site/Blocks";
import {
  applicationFilters,
  applicationFor,
  isInspirationImage,
  type Application,
} from "@/lib/portfolio-categories";
import { useQuery } from "@tanstack/react-query";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { DeferredLens } from "@/components/site/DeferredLens";
import { getPortfolioItems, type PortfolioItem } from "@/lib/portfolio-admin";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    pageHead({
      title: "Hand Embroidery Portfolio | Zardosi Atelier",
      description:
        "Explore embroidered surfaces, handcrafted accessories and bespoke developments from Zardosi Atelier across couture, fashion, textiles and motifs.",
      path: "/portfolio",
      crumbs: [{ name: "Portfolio", path: "/portfolio" }],
    }),
  component: PortfolioPage,
});

function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <a
      href={`/portfolio/item/${item.id}`}
      className="group relative block cursor-pointer overflow-hidden bg-[#FAF7F2]"
      style={{
        border: "1px solid rgba(212,175,55,0.18)",
        transition:
          "border-color 0.7s cubic-bezier(0.4,0,0.2,1), box-shadow 0.7s cubic-bezier(0.4,0,0.2,1)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(212,175,55,0.72)";
        el.style.boxShadow = "0 0 0 1px rgba(212,175,55,0.38), 0 8px 40px rgba(0,0,0,0.22)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(212,175,55,0.18)";
        el.style.boxShadow = "none";
      }}
    >
      <DeferredLens zoomFactor={2.2} lensSize={140} isStatic={false}>
        <img
          src={item.thumbnailUrl ?? item.url}
          alt={item.caption}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw"
          className="block h-auto w-full object-cover transition duration-[1400ms] group-hover:scale-[1.07]"
        />
      </DeferredLens>
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(to top, rgba(8,5,3,0.88) 0%, rgba(8,5,3,0.30) 40%, transparent 100%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-5 lg:p-6">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#AD9367] sm:text-[10px]">
          {item.tag}
          {isInspirationImage(item) ? " · Inspiration image" : ""}
        </p>
        <h2 className="mt-1 font-serif text-sm leading-tight text-[#F5F0E8] sm:mt-2 sm:text-2xl lg:text-3xl">
          {item.caption}
        </h2>
      </div>
    </a>
  );
}

function PortfolioPage() {
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["portfolio"],
    queryFn: () => getPortfolioItems(),
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
  const [filter, setFilter] = useState<Application | null>(null);
  const available = applicationFilters.filter((name) =>
    items.some((item) => applicationFor(item) === name),
  );
  const shown = filter ? items.filter((item) => applicationFor(item) === filter) : items;

  return (
    <PageShell>
      <Intro
        eyebrow="Portfolio"
        title="The Beauty of Detail."
        lead="Every piece represents a dialogue between creative vision and skilled craftsmanship. Explore a selection of embroidered surfaces, handcrafted accessories and bespoke developments."
      />
      <section className="luxury-silk-bg py-10 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <div
            role="group"
            aria-label="Filter by application"
            className="mb-8 flex flex-wrap gap-2"
          >
            {[null, ...available].map((name) => (
              <button
                key={name ?? "all"}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={`border px-5 py-2 text-[12px] font-bold uppercase tracking-[0.18em] ${
                  filter === name ? "border-ink bg-ink text-ivory" : "border-ink/30 text-ink"
                }`}
              >
                {name ?? "All Works"}
              </button>
            ))}
          </div>
          {isLoading ? (
            <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="mb-3 h-48 break-inside-avoid animate-pulse bg-[#E9DFD1] sm:h-80"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="border border-gold/20 bg-ivory px-6 py-16 text-center">
              <span className="eyebrow">Portfolio Empty</span>
              <h2 className="mt-3 font-serif text-4xl">No portfolio items yet.</h2>
              <p className="mx-auto mt-3 max-w-[52ch] text-sm font-medium text-ink-soft">
                Add or seed images in the Admin Panel and they will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4">
              {shown.map((item, i) => (
                <Reveal key={item.id} delay={(i % 3) * 100} className="mb-3 break-inside-avoid">
                  <PortfolioCard item={item} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
      <ClosingCta />
    </PageShell>
  );
}
