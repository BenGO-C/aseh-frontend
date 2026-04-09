import Link from "next/link";
import {
  ArrowRight,
  Brain,
  BrainCircuit,
  Gem,
  Layers3,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricBar } from "@/components/shared/metric-bar";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";

const memories = [
  {
    title: "First Night Conversation",
    type: "emotion",
    strength: 92,
    summary: "Established the initial trust and emotional anchor that now shapes future companion tone.",
    pinned: true,
  },
  {
    title: "Morning Trading Routine",
    type: "habit",
    strength: 76,
    summary: "On weekday mornings, the preferred flow is market checking and trading prompts before task execution.",
    pinned: false,
  },
  {
    title: "Preferred Tone: Calm + Direct",
    type: "fact",
    strength: 84,
    summary: "Prefers concise and direct communication, but expects clear judgment at key moments.",
    pinned: true,
  },
  {
    title: "Hong Kong Work Rhythm",
    type: "milestone",
    strength: 68,
    summary: "Work intensity is concentrated between 9:00 and 22:00, so reminder density should stay effective, not noisy.",
    pinned: false,
  },
  {
    title: "AI + Web3 Focus",
    type: "fact",
    strength: 88,
    summary: "Long-term focus on AI automation monetization, Web3 trading systems, and productized agents.",
    pinned: true,
  },
];

const personality = [
  { label: "Warmth", value: 84, tone: "violet" as const },
  { label: "Professionalism", value: 88, tone: "cyan" as const },
  { label: "Humor", value: 62, tone: "amber" as const },
  { label: "Initiative", value: 79, tone: "emerald" as const },
  { label: "Attachment", value: 71, tone: "violet" as const },
  { label: "Rationality", value: 90, tone: "cyan" as const },
];

const evolutionLog = [
  {
    time: "Apr 07 · 15:40",
    title: "Unlocked proactive reminder mode",
    detail: "Improved proactive reminder strategy while keeping interruptions low and aligned with working hours.",
    tone: "cyan",
  },
  {
    time: "Apr 07 · 14:20",
    title: "Strengthened preference cluster",
    detail: "Reinforced three core preference areas: communication style, work rhythm, and project focus.",
    tone: "violet",
  },
  {
    time: "Apr 07 · 13:10",
    title: "Companion voice calibration",
    detail: "Calibrated the voice persona toward calm, trustworthy, and direct delivery.",
    tone: "emerald",
  },
  {
    time: "Apr 06 · 21:45",
    title: "Memory drift check passed",
    detail: "Persona drift and mis-reinforcement risks remain within the safe range.",
    tone: "amber",
  },
];

const toneDot = {
  cyan: "bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.55)]",
  violet: "bg-violet-300 shadow-[0_0_16px_rgba(196,181,253,0.55)]",
  amber: "bg-amber-300 shadow-[0_0_16px_rgba(252,211,77,0.55)]",
  emerald: "bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.55)]",
};

function SoulProgressRing() {
  return (
    <div className="relative mx-auto flex size-56 items-center justify-center rounded-full border border-white/10 bg-[radial-gradient(circle_at_center,rgba(14,20,42,0.95),rgba(7,10,22,0.75))]">
      <div
        className="absolute inset-3 rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, rgba(103,232,249,0.95) 0deg, rgba(129,140,248,0.95) 160deg, rgba(196,181,253,0.95) 250deg, rgba(255,255,255,0.08) 250deg 360deg)",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 18px), black 0)",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 18px), black 0)",
        }}
      />
      <div className="absolute inset-8 rounded-full border border-white/8 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_45%),rgba(7,10,22,0.92)]" />
      <div className="relative text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-amber-100/70">Soul Level</div>
        <div className="mt-3 text-5xl font-semibold text-white">12</div>
        <div className="mt-2 text-sm text-white/55">680 / 1000 XP</div>
      </div>
    </div>
  );
}

export default function EvolutionPage() {
  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="overflow-hidden p-6 md:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr] xl:items-center">
            <SectionHeading
              eyebrow="Evolution Dashboard"
              title="Evolution Dashboard"
              description="ASEH's persona growth layer: a visual system for long-term memory, personality dimensions, soul level, and evolution logs—showcasing trainability, explainability, and assetization potential."
              action={
                <Link href="/marketplace">
                  <Button>
                    Go to Marketplace
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-2 text-sm text-white/75">
                  <Gem className="size-4 text-fuchsia-200" />
                  Core Persona Stability
                </div>
                <div className="mt-4 text-3xl font-semibold text-white">96%</div>
                <div className="mt-2 text-sm text-white/45">The main persona axis is stable and suitable for long-term memory evolution</div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-2 text-sm text-white/75">
                  <TrendingUp className="size-4 text-amber-200" />
                  Weekly Growth
                </div>
                <div className="mt-4 text-3xl font-semibold text-white">+14.8%</div>
                <div className="mt-2 text-sm text-white/45">Interaction quality and core memory density continue to rise</div>
              </div>
            </div>
          </div>
        </GlassPanel>

        <div className="grid gap-4 lg:grid-cols-4">
          <StatCard label="Soul Level" value="Lv.12" hint="320 XP needed for the next level" tone="cyan" icon={<Sparkles className="size-4" />} />
          <StatCard label="Core Memory" value="128" hint="Permanent long-term memory nodes" tone="violet" icon={<Layers3 className="size-4" />} />
          <StatCard label="Profile Safety" value="96%" hint="Persona drift control remains stable" tone="emerald" icon={<ShieldCheck className="size-4" />} />
          <StatCard label="Reasoning Bias" value="Balanced" hint="Dual-track calibration: rational + gentle" icon={<Brain className="size-4" />} />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <GlassPanel className="p-5 md:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Soul Progress</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Level & Growth Progress</div>
                </div>
                <Star className="size-5 text-cyan-200" />
              </div>

              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <SoulProgressRing />
                <div className="space-y-4">
                  <MetricBar label="Interaction Time XP" value={72} tone="cyan" icon={<Sparkles className="size-4" />} />
                  <MetricBar label="Memory Density" value={81} tone="violet" icon={<Layers3 className="size-4" />} />
                  <MetricBar label="Task Completion Weight" value={67} tone="emerald" icon={<BrainCircuit className="size-4" />} />
                  <MetricBar label="Token Consumption Bonus" value={54} tone="amber" icon={<TrendingUp className="size-4" />} />
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Memory Matrix</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Long-term Memory Matrix</div>
                </div>
                <Lock className="size-5 text-violet-200" />
              </div>

              <div className="space-y-3">
                {memories.map((memory) => (
                  <div key={memory.title} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-medium text-white">{memory.title}</div>
                          {memory.pinned ? (
                            <span className="rounded-full border border-amber-200/20 bg-amber-200/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-amber-100">
                              Core
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{memory.type}</div>
                        <div className="mt-3 text-sm leading-6 text-white/55">{memory.summary}</div>
                      </div>
                      <div className="w-24 shrink-0 text-right">
                        <div className="text-sm font-medium text-cyan-200">{memory.strength}%</div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/8">
                          <div className="h-full rounded-full bg-gradient-to-r from-amber-200 via-rose-200 to-fuchsia-300" style={{ width: `${memory.strength}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>

          <div className="space-y-6">
            <GlassPanel className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Personality Radar</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Personality Dimension Distribution</div>
                </div>
                <Brain className="size-5 text-fuchsia-200" />
              </div>

              <div className="rounded-[28px] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.1),transparent_34%),rgba(255,255,255,0.02)] p-5">
                <div className="mb-5 grid place-items-center">
                  <div className="relative grid size-72 place-items-center rounded-full border border-white/8">
                    <div className="absolute inset-6 rounded-full border border-white/8" />
                    <div className="absolute inset-12 rounded-full border border-white/8" />
                    <div className="absolute inset-[4.5rem] rounded-full border border-white/8" />
                    <div className="absolute h-px w-[82%] bg-white/8" />
                    <div className="absolute h-[82%] w-px bg-white/8" />
                    <div className="absolute h-px w-[82%] rotate-45 bg-white/8" />
                    <div className="absolute h-px w-[82%] -rotate-45 bg-white/8" />
                    <div className="relative z-10 size-3 rounded-full bg-amber-200 shadow-[0_0_18px_rgba(251,191,36,0.55)]" />
                    <div className="absolute -top-3 text-xs text-white/45">Warmth</div>
                    <div className="absolute -right-7 text-xs text-white/45">Professionalism</div>
                    <div className="absolute -bottom-3 text-xs text-white/45">Rationality</div>
                    <div className="absolute -left-8 text-xs text-white/45">Attachment</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {personality.map((item) => (
                    <MetricBar key={item.label} label={item.label} value={item.value} tone={item.tone} />
                  ))}
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Evolution Log</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Evolution Records</div>
                </div>
                <TrendingUp className="size-5 text-violet-200" />
              </div>
              <div className="space-y-3">
                {evolutionLog.map((item) => (
                  <div key={`${item.time}-${item.title}`} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4">
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 size-2.5 rounded-full ${toneDot[item.tone as keyof typeof toneDot]}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-sm font-medium text-white">{item.title}</div>
                          <div className="text-xs text-white/35">{item.time}</div>
                        </div>
                        <div className="mt-2 text-sm leading-6 text-white/55">{item.detail}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
