"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Copy, Gem, Heart, Search, SlidersHorizontal, Sparkles, Wallet } from "lucide-react";

import { CloneModal } from "@/components/marketplace/clone-modal";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Button } from "@/components/ui/button";
import { marketplaceItems, type MarketplaceAsset } from "@/lib/marketplace";

const filters = ["All", "High-Utility", "Emotional", "Finance", "Lifestyle"] as const;

export function MarketplaceClient() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<MarketplaceAsset | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === "All") return marketplaceItems;
    return marketplaceItems.filter((item) => item.tag === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <div className="space-y-6">
          <GlassPanel className="p-5 md:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-white/50">
                <Search className="size-4 text-amber-200" />
                Search persona packs / prompt systems / skill bundles (Preview)
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={
                      activeFilter === filter
                        ? "rounded-full border border-amber-200/20 bg-amber-200/12 px-3 py-1.5 text-xs text-amber-100"
                        : "rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white"
                    }
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </GlassPanel>

          <div className="grid gap-4 md:grid-cols-2">
            {visibleItems.map((item) => (
              <GlassPanel key={item.id} className="overflow-hidden p-0">
                <div className="h-44 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.18),transparent_28%),linear-gradient(135deg,#1a111c,#0d0a13)]" />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-amber-200/20 bg-amber-200/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-amber-100">
                      {item.tag}
                    </span>
                    <button type="button" className="text-white/45 transition-colors hover:text-rose-300">
                      <Heart className="size-4" />
                    </button>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm text-white/55">by {item.author}</p>
                  <p className="mt-3 text-sm leading-6 text-white/50">{item.description}</p>
                  <div className="mt-5 flex items-center justify-between text-sm text-white/45">
                    <span>{item.likes} likes</span>
                    <span>{item.clones} clones</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase tracking-[0.2em] text-white/35">Clone Price</div>
                      <div className="mt-1 text-lg font-semibold text-white">
                        {item.price} {item.currency}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/marketplace/${item.id}`}>
                        <Button variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]">
                          Details
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        className="border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]"
                        onClick={() => setSelected(item)}
                      >
                        <Copy className="size-4" />
                        Clone
                      </Button>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <GlassPanel className="p-5 md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-xs uppercase tracking-[0.26em] text-white/40">Marketplace Insights</div>
              <SlidersHorizontal className="size-4 text-amber-200" />
            </div>
            <div className="space-y-3">
              {[
                ["Live Packs", "24"],
                ["Top Creator Royalties", "12%"],
                ["Weekly Clone Volume", "+38%"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <span className="text-sm text-white/65">{label}</span>
                  <span className="text-sm font-medium text-white">{value}</span>
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-5 md:p-6">
            <div className="text-xs uppercase tracking-[0.26em] text-white/40">Ownership Layer</div>
            <div className="mt-4 space-y-3">
              {[
                ["Off-chain Packs", "18 live", <Gem key="g1" className="size-4 text-fuchsia-200" />],
                ["On-chain Ready", "6 queued", <Sparkles key="g2" className="size-4 text-amber-200" />],
                ["Creator Royalties", "12% default", <Wallet key="g3" className="size-4 text-rose-200" />],
              ].map(([label, value, icon], idx) => (
                <div key={`${label}-${idx}`} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <div className="flex items-center gap-3 text-sm text-white/70">
                    {icon}
                    {label}
                  </div>
                  <div className="text-sm font-medium text-white">{value}</div>
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-5 md:p-6">
            <div className="text-xs uppercase tracking-[0.26em] text-white/40">Payment Preview</div>
            <div className="mt-4 space-y-3">
              {[
                ["USDT", "Stable clone checkout"],
                ["SOL", "Fast creator settlement"],
                ["Wallet Connect", "Preview mode only"],
              ].map(([label, hint]) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <Wallet className="size-4 text-amber-200" />
                    {label}
                  </div>
                  <div className="mt-1 text-sm text-white/50">{hint}</div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>

      <CloneModal open={!!selected} onClose={() => setSelected(null)} asset={selected} />
    </>
  );
}
