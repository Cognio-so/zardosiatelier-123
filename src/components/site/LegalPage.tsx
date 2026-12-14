import { SiteShell } from "@/components/site/SiteShell";
import { Intro, Section } from "@/components/site/Blocks";
import { CONTACT_EMAIL } from "@/lib/site-content";

export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: [heading: string, body: string][];
}) {
  return (
    <SiteShell>
      <Intro eyebrow="Policies" title={title} />
      <Section>
        <p className="border border-gold bg-linen p-5">
          Draft pending review. This text has not yet been approved and may change.
        </p>
        {sections.map(([heading, body]) => (
          <div key={heading} className="mt-8 max-w-3xl">
            <h2 className="font-serif !text-3xl">{heading}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{body}</p>
          </div>
        ))}
        <p className="mt-10">
          Questions:{" "}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>
    </SiteShell>
  );
}
