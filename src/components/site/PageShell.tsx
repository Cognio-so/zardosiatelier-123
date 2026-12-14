import type { ReactNode } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { ClosingCta } from "@/components/site/Blocks";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <SiteShell>
      <div className="bg-[#F4EFE7]">{children}</div>
    </SiteShell>
  );
}

export function CTABand() {
  return <ClosingCta />;
}
