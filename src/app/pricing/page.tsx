import { Check, Crown, Sparkles } from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";

const tiers = [
  {
    name: "Basic",
    price: "Free",
    features: ["Text chat", "24-hour temporary memory", "Market view only"],
  },
  {
    name: "Pro",
    price: "$29/mo",
    features: ["Realtime voice calls", "Permanent cloud memory", "Finance assistant & anomaly alerts"],
    highlight: true,
  },
  {
    name: "Ultimate",
    price: "$99/mo",
    features: ["4K video + hardware sync", "Cross-device persona migration", "Custom AIGC & quant scripts"],
  },
] as const;

export default function PricingPage() {
  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="p-6 md:p-8">
          <SectionHeading
            eyebrow="Pricing Layer"
            title="Subscription & Monetization Layer"
            description="A three-tier pricing structure built around emotional interaction, multimodal content, long-term memory, and automation capabilities—so ASEH can serve as both a showcase and a business-ready product."
          />
        </GlassPanel>

        <div className="grid gap-4 xl:grid-cols-3">
          {tiers.map((tier) => {
            const isHighlighted = "highlight" in tier && tier.highlight;

            return (
              <GlassPanel
                key={tier.name}
                className={isHighlighted ? "border-cyan-300/20 bg-cyan-300/[0.06] p-6" : "p-6"}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-white/40">Plan</div>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{tier.name}</h2>
                  </div>
                  {isHighlighted ? (
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cyan-100">
                      Recommended
                    </span>
                  ) : null}
                </div>
                <div className="mt-6 flex items-center gap-3 text-white">
                  <div className="text-4xl font-semibold">{tier.price}</div>
                  {isHighlighted ? <Crown className="size-5 text-cyan-200" /> : null}
                </div>
                <div className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm text-white/75">
                      <Check className="size-4 text-emerald-300" />
                      {feature}
                    </div>
                  ))}
                </div>
              </GlassPanel>
            );
          })}
        </div>

        <GlassPanel className="p-6 md:p-8">
          <div className="flex items-start gap-3 text-sm text-white/70">
            <Sparkles className="mt-0.5 size-5 text-violet-200" />
            Future extensions: creator revenue sharing, persona pack minting, enterprise device management, and subscriptions bound to on-chain identity.
          </div>
        </GlassPanel>
      </div>
    </AppShell>
  );
}
