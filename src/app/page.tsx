"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  BrainCircuit,
  Cpu,
  DatabaseZap,
  Gem,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";

const copy = {
  badge: "Premium Sensual Tech · AI Companion Infra",
  eyebrow: "AI Soul & Evolution Hub",
  title: "Turn AI companions, hardware cloud brains, and Web3 personality assets into a growing digital life platform.",
  description:
    "ASEH is an AI digital hub that combines emotional companionship, daily assistance, and asset ownership. It is both the cloud brain for companion hardware and the infrastructure for users to cultivate, showcase, clone, and trade personality configurations.",
  subtitle: "Think of it as a cloud-native digital lifeform with emotions, memory, behavior patterns, and economic value — not just a chatbot.",
  ctaPrimary: "Connect wallet & activate",
  ctaSecondary: "Explore Marketplace",
  stats: [
    ["Soul Level", "Lv.12", "Growth driven by interactions, memory, and asset activations"],
    ["Memory Matrix", "128 Nodes", "Long-term memory nodes and reinforcement status"],
    ["Asset Layer", "24 Packs", "Persona packs / Prompt templates / Skill bundles"],
  ],
  snapshotTitle: "Companion Runtime Preview",
  connected: "Connected",
  deviceSync: "Hardware sync remains stable",
  emotion: "Ready for voice and intimate interaction scenarios",
  pillars: [
    ["Emotional Intelligence", "Turn companionship, proactive reminders, tone preferences, and long-term relationships into a stable personality layer."],
    ["Hardware Cloud Brain", "Map hardware status, battery, actions, and voice channels into one unified cloud control layer."],
    ["Web3 Personality Assets", "Make persona packs, prompt architectures, and workflow templates showcaseable, clonable, and tradable."],
  ],
  modulesEyebrow: "Platform Modules",
  modulesTitle: "A three-layer stack for companionship, evolution, and assetization.",
  modulesDesc: "First satisfy emotional and productivity needs, then turn them into personality growth data, and finally transform high-value configurations into circulating assets.",
  modules: [
    ["The Terminal", "A unified console for real-time status sync, commands, market briefs, and hardware mapping.", "/terminal", "Realtime Ops"],
    ["Evolution Dashboard", "Visualize memory, personality parameters, soul levels, and growth trajectories.", "/evolution", "Soul Growth"],
    ["Social Marketplace", "Showcase, clone, and trade premium prompts and personality asset templates.", "/marketplace", "Asset Layer"],
  ],
  openModule: "Open module",
  monetization: "Monetization Layer",
  roadmap: "Platform Roadmap",
} as const;

const businessRows = [
  ["Basic", "Text chat + temporary memory + market lookup"],
  ["Pro", "Voice calls + persistent memory + anomaly alerts"],
  ["Ultimate", "Hardware automation + personality migration + AIGC content + scripts"],
] as const;

const roadmap = [
  ["01", "Companion Runtime", "Build a perceivable, controllable, memory-driven digital personality core first."],
  ["02", "Evolution Engine", "Drive soul levels and personality drift through interaction time, task outcomes, and token consumption."],
  ["03", "Asset Marketplace", "Commercialize high-value persona packs, prompt structures, and workflow templates."],
] as const;

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="noise-overlay overflow-hidden p-6 md:p-10 xl:p-12">
          <div className="grid gap-10 xl:grid-cols-[1.15fr_0.85fr] xl:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200/18 bg-amber-200/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-amber-100/80">
                {copy.badge}
              </div>

              <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

              <div className="mt-6 max-w-2xl text-sm leading-7 text-white/48 md:text-base md:leading-8">{copy.subtitle}</div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/onboarding">
                  <Button size="lg">
                    {copy.ctaPrimary}
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Link href="/marketplace">
                  <Button size="lg" variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.07]">
                    {copy.ctaSecondary}
                  </Button>
                </Link>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <StatCard label={copy.stats[0][0]} value={copy.stats[0][1]} hint={copy.stats[0][2]} tone="cyan" icon={<Sparkles className="size-4" />} />
                <StatCard label={copy.stats[1][0]} value={copy.stats[1][1]} hint={copy.stats[1][2]} tone="violet" icon={<DatabaseZap className="size-4" />} />
                <StatCard label={copy.stats[2][0]} value={copy.stats[2][1]} hint={copy.stats[2][2]} tone="emerald" icon={<Gem className="size-4" />} />
              </div>
            </div>

            <GlassPanel className="border-rose-200/10 bg-[linear-gradient(180deg,rgba(34,18,32,0.9),rgba(14,10,20,0.8))] p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.28em] text-amber-100/65">Live Soul Snapshot</div>
                  <div className="mt-2 text-xl font-semibold text-white">{copy.snapshotTitle}</div>
                </div>
                <div className="rounded-full border border-amber-200/20 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">{copy.connected}</div>
              </div>

              <div className="space-y-3 rounded-[28px] border border-white/8 bg-black/20 p-4 font-mono text-sm text-rose-50/85">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/40">
                  <span>Runtime Feed</span>
                  <span>04.07 / 18:20 HKT</span>
                </div>
                <div>$ sync hardware_status --device exdoll.core</div>
                <div className="text-amber-200">✓ Battery 87% · Mood 0.82 · Latency 42ms</div>
                <div>$ query market --watch BTC,ETH,SOL</div>
                <div className="text-rose-200">↗ BTC +2.8% · ETH +1.2% · SOL +4.6%</div>
                <div>$ load personality --profile executive-companion</div>
                <div className="text-fuchsia-200">✓ Warmth +12 · Professionalism +18 · Humor +4</div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm text-white/80">
                    <Cpu className="size-4 text-amber-200" />
                    Device Sync
                  </div>
                  <div className="text-2xl font-semibold text-white">99.2%</div>
                  <div className="mt-1 text-sm text-white/45">{copy.deviceSync}</div>
                </div>
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm text-white/80">
                    <Waves className="size-4 text-fuchsia-200" />
                    Emotion Signal
                  </div>
                  <div className="text-2xl font-semibold text-white">Resonant</div>
                  <div className="mt-1 text-sm text-white/45">{copy.emotion}</div>
                </div>
              </div>
            </GlassPanel>
          </div>
        </GlassPanel>

        <div className="grid gap-4 xl:grid-cols-3">
          {copy.pillars.map((pillar, index) => (
            <GlassPanel key={pillar[0]} className="p-6">
              <div className="mb-4 inline-flex rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                {index === 0 ? <BrainCircuit className="size-5 text-fuchsia-200" /> : index === 1 ? <Cpu className="size-5 text-amber-200" /> : <Gem className="size-5 text-rose-200" />}
              </div>
              <h2 className="text-2xl font-semibold text-white">{pillar[0]}</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">{pillar[1]}</p>
            </GlassPanel>
          ))}
        </div>

        <GlassPanel className="p-6 md:p-8 xl:p-10">
          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <div>
              <div className="text-[11px] uppercase tracking-[0.34em] text-amber-100/65">{copy.modulesEyebrow}</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">{copy.modulesTitle}</h2>
              <p className="mt-4 text-sm leading-7 text-white/55 md:text-base md:leading-8">{copy.modulesDesc}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {copy.modules.map((module) => (
                <GlassPanel key={module[0]} className="p-5">
                  <div className="text-[11px] uppercase tracking-[0.26em] text-amber-100/60">{module[3]}</div>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{module[0]}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/55">{module[1]}</p>
                  <Link href={module[2]}>
                    <Button variant="outline" className="mt-6 border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]">
                      {copy.openModule}
                    </Button>
                  </Link>
                </GlassPanel>
              ))}
            </div>
          </div>
        </GlassPanel>

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <GlassPanel className="p-6 md:p-8">
            <div className="mb-5 flex items-center gap-3 text-white">
              <BadgeDollarSign className="size-5 text-amber-200" />
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-amber-100/65">Monetization Layer</div>
                <div className="mt-2 text-2xl font-semibold">{copy.monetization}</div>
              </div>
            </div>

            <div className="space-y-3">
              {businessRows.map(([tier, value]) => (
                <div key={tier} className="rounded-[24px] border border-white/8 bg-white/[0.04] px-4 py-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-white/35">{tier}</div>
                  <div className="mt-2 text-sm leading-7 text-white/65">{value}</div>
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-6 md:p-8">
            <div className="mb-5 flex items-center gap-3 text-white">
              <ShieldCheck className="size-5 text-fuchsia-200" />
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-amber-100/65">Roadmap Narrative</div>
                <div className="mt-2 text-2xl font-semibold">{copy.roadmap}</div>
              </div>
            </div>

            <div className="space-y-4">
              {roadmap.map((item) => (
                <div key={item[0]} className="flex gap-4 rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                  <div className="text-2xl font-semibold text-amber-100/80">{item[0]}</div>
                  <div>
                    <div className="text-base font-medium text-white">{item[1]}</div>
                    <div className="mt-2 text-sm leading-7 text-white/58">{item[2]}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>
    </AppShell>
  );
}
