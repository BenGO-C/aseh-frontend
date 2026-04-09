import { AppShell } from "@/components/layout/app-shell";
import { MarketplaceClient } from "@/components/marketplace/marketplace-client";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { getSiweSession } from "@/lib/siwe";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function MarketplacePage() {
  const session = await getSiweSession();

  const t = {
    eyebrow: "Social Marketplace",
    title: "Creator Marketplace",
    description: session
      ? "Explore AI prompt architectures, persona parameter packs, and high-value workflow templates. The current version already supports Clone writes into the local database and shows owned assets in Profile."
      : "Explore AI prompt architectures, persona parameter packs, and high-value workflow templates. The current version already supports filtering, detail pages, and the Clone-to-database flow; connect your wallet and finish SIWE login before saving assets.",
    action: session ? "View my assets" : "View pricing tiers",
  };

  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="p-6 md:p-8">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
            action={
              <Link href={session ? "/profile" : "/pricing"}>
                <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
                  {t.action}
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            }
          />
        </GlassPanel>

        <MarketplaceClient />
      </div>
    </AppShell>
  );
}
