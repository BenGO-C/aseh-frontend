import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Gem, ShieldCheck, Sparkles, TrendingUp, Wallet } from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Button } from "@/components/ui/button";
import { getServerLocale } from "@/lib/i18n";
import { getMarketplaceItemById } from "@/lib/marketplace";

export default async function MarketplaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = getMarketplaceItemById(id);
  const locale = await getServerLocale();

  if (!asset) {
    notFound();
  }

  const t = locale === "zh"
    ? {
        back: "返回 Marketplace",
        package: "Clone Package",
        includes: "包含人格参数、Prompt 架构、记忆策略模板与响应风格预设。",
        cloneFromList: "返回列表进行 Clone",
        signals: "Asset Signals",
        advanced: "兼容高级陪伴场景",
        stable: "模板稳定性验证通过",
        future: "支持未来资产映射",
        growth: "最近 7 日 Clone 增长 +18%",
        settlement: "支持 USDT / SOL 模拟结算",
      }
    : {
        back: "Back to Marketplace",
        package: "Clone Package",
        includes: "Includes persona parameters, prompt architecture, memory strategy templates, and response style presets.",
        cloneFromList: "Back to list to Clone",
        signals: "Asset Signals",
        advanced: "Compatible with advanced companion scenarios",
        stable: "Template stability verified",
        future: "Supports future asset mapping",
        growth: "Clone growth +18% in the last 7 days",
        settlement: "Supports simulated USDT / SOL settlement",
      };

  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <Link href="/marketplace" className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white">
          <ArrowLeft className="size-4" />
          {t.back}
        </Link>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <GlassPanel className="overflow-hidden p-0">
            <div className="h-80 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.25),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(167,139,250,0.22),transparent_30%),linear-gradient(135deg,#11172b,#090c18)]" />
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                {asset.statusBadges.map((badge, index) => (
                  <span
                    key={`${badge}-${index}`}
                    className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cyan-100"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <h1 className="mt-5 text-4xl font-semibold text-white">{asset.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-white/60">{asset.longDescription}</p>

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {asset.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/35">{stat.label}</div>
                    <div className="mt-2 text-2xl font-semibold text-white">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {asset.useCases.map((pill) => (
                  <div key={pill} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/70">
                    {pill}
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>

          <div className="space-y-6">
            <GlassPanel className="p-5 md:p-6">
              <div className="text-xs uppercase tracking-[0.26em] text-white/40">{t.package}</div>
              <div className="mt-4 text-3xl font-semibold text-white">
                {asset.price} {asset.currency}
              </div>
              <div className="mt-2 text-sm text-white/55">{t.includes}</div>
              <div className="mt-5 space-y-3">
                {asset.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm text-white/75">
                    <Check className="size-4 text-emerald-300" />
                    {feature}
                  </div>
                ))}
              </div>
              <Link href="/marketplace" className="block">
                <Button className="mt-6 w-full bg-cyan-300 text-slate-950 hover:bg-cyan-200">
                  <Copy className="size-4" />
                  {t.cloneFromList}
                </Button>
              </Link>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="text-xs uppercase tracking-[0.26em] text-white/40">{t.signals}</div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <Sparkles className="size-4 text-cyan-200" /> {t.advanced}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <ShieldCheck className="size-4 text-emerald-300" /> {t.stable}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <Gem className="size-4 text-violet-200" /> {t.future}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <TrendingUp className="size-4 text-amber-200" /> {t.growth}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <Wallet className="size-4 text-cyan-200" /> {t.settlement}
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
