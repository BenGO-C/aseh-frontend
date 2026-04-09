import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  BarChart3,
  BrainCircuit,
  CandlestickChart,
  Cpu,
  Gauge,
  HeartPulse,
  Mic,
  RadioTower,
  ScanHeart,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Waves,
  Zap,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricBar } from "@/components/shared/metric-bar";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatCard } from "@/components/shared/stat-card";
import { TerminalLine } from "@/components/shared/terminal-line";
import { Button } from "@/components/ui/button";

const commandHistory = [
  { prefix: "$", text: "query market --symbols BTC,ETH,SOL", tone: "default" as const },
  { prefix: "↳", text: "BTC +2.8% · ETH +1.2% · SOL +4.6% · pnl_today +4.92%", tone: "cyan" as const },
  { prefix: "$", text: "sync emotion --source sensor-array", tone: "default" as const },
  { prefix: "✓", text: "Mood vector aligned · intimacy signal 0.82 · calmness 0.76", tone: "violet" as const },
  { prefix: "$", text: "run scene --mode night-companion --voice aria", tone: "default" as const },
  { prefix: "✓", text: "Voice relay armed · hardware motion queue staged successfully", tone: "emerald" as const },
  { prefix: "$", text: "watch strategy --name soul-alpha-grid", tone: "default" as const },
  { prefix: "!", text: "SOL breakout alert triggered at 247.80 · confidence 88%", tone: "amber" as const },
];

const quickCommands = [
  "Sync hardware state",
  "Switch to executive mode",
  "Check BTC price",
  "Run good night mode",
  "View today's profit",
  "Enable voice standby",
];

const feedRows = [
  { symbol: "BTC", price: "$82,420", delta: "+2.8%", pnl: "+$1,280", positive: true },
  { symbol: "ETH", price: "$4,980", delta: "+1.2%", pnl: "+$420", positive: true },
  { symbol: "SOL", price: "$248", delta: "+4.6%", pnl: "+$2,140", positive: true },
  { symbol: "ARB", price: "$1.84", delta: "-0.8%", pnl: "-$120", positive: false },
];

const activityEvents = [
  { time: "15:42", title: "Voice command layer hot standby", detail: "Microphone and emotion recognition channels are ready", tone: "cyan" },
  { time: "15:39", title: "Mood sync completed", detail: "Hardware emotion sensors returned four primary vector signals", tone: "violet" },
  { time: "15:34", title: "Strategy alert pushed", detail: "Soul Alpha Grid triggered a SOL breakout signal", tone: "amber" },
  { time: "15:26", title: "Executive profile loaded", detail: "The executive companion persona template has been applied to this session", tone: "emerald" },
];

const toneDot = {
  cyan: "bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.55)]",
  violet: "bg-violet-300 shadow-[0_0_16px_rgba(196,181,253,0.55)]",
  amber: "bg-amber-300 shadow-[0_0_16px_rgba(252,211,77,0.55)]",
  emerald: "bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.55)]",
};

export default function TerminalPage() {
  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="overflow-hidden p-6 md:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-center">
            <SectionHeading
              eyebrow="The Terminal"
              title="Terminal Control Console"
              description="ASEH's realtime operations surface. It centralizes device control, emotion sync, command input, market updates, and strategy alerts into one cyber-style primary interface."
              action={
                <div className="flex flex-wrap gap-3">
                  <Link href="/evolution">
                    <Button>
                      View evolution status
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                  <Button variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]">
                    <Mic className="size-4" />
                    Voice Ready
                  </Button>
                </div>
              }
            />

            <GlassPanel className="border-rose-200/10 bg-[linear-gradient(180deg,rgba(32,18,30,0.9),rgba(12,10,18,0.8))] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.28em] text-amber-100/65">System Pulse</div>
                  <div className="mt-2 text-xl font-semibold text-white">Soul Runtime Snapshot</div>
                </div>
                <div className="rounded-full border border-amber-200/20 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">
                  Stable Online
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/35">Response Time</div>
                  <div className="mt-2 text-3xl font-semibold text-white">42ms</div>
                  <div className="mt-1 text-sm text-white/45">Hardware-to-cloud sync latency</div>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/35">Emotion Bandwidth</div>
                  <div className="mt-2 text-3xl font-semibold text-white">0.82</div>
                  <div className="mt-1 text-sm text-white/45">Current emotional resonance strength</div>
                </div>
              </div>
            </GlassPanel>
          </div>
        </GlassPanel>

        <div className="grid gap-4 lg:grid-cols-4">
          <StatCard label="Connection" value="Online" hint="Exdoll Core / 42ms" tone="cyan" icon={<RadioTower className="size-4" />} />
          <StatCard label="Battery" value="87%" hint="Estimated runtime 9.4h" tone="emerald" icon={<HeartPulse className="size-4" />} />
          <StatCard label="Mood Index" value="0.82" hint="Intimacy interaction threshold activated" tone="violet" icon={<BrainCircuit className="size-4" />} />
          <StatCard label="Soul Mode" value="Executive" hint="Professional collaboration + emotional companionship" icon={<TerminalSquare className="size-4" />} />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <GlassPanel className="p-5 md:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-amber-100/65">Command Console</div>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Runtime Command Surface</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/55">
                  Text / Voice / Intent Parser
                </div>
              </div>

              <div className="rounded-[28px] border border-white/8 bg-black/35 p-4 md:p-5">
                <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/35">
                  <span>Session Feed</span>
                  <span>Realtime Preview</span>
                </div>
                <div className="space-y-1">
                  {commandHistory.map((item, index) => (
                    <TerminalLine key={`${item.text}-${index}`} prefix={item.prefix} tone={item.tone}>
                      {item.text}
                    </TerminalLine>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-[24px] border border-rose-200/10 bg-[linear-gradient(180deg,rgba(24,15,28,0.9),rgba(12,10,18,0.76))] p-4">
                <div className="mb-3 flex items-center gap-2 text-sm text-white/70">
                  <AudioLines className="size-4 text-rose-200" />
                  Command Input Preview
                </div>
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <div className="flex-1 rounded-2xl border border-white/8 bg-black/30 px-4 py-3 font-mono text-sm text-white/55">
                    &gt; try: "Switch to night companion mode and report BTC market status"
                  </div>
                  <Button>
                    <Zap className="size-4" />
                    Execute
                  </Button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {quickCommands.map((command) => (
                    <div key={command} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/60">
                      {command}
                    </div>
                  ))}
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Hardware & Emotion Telemetry</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Multi-signal Monitoring</div>
                </div>
                <Gauge className="size-5 text-cyan-200" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <MetricBar label="Mood Stability" value={82} tone="violet" icon={<ScanHeart className="size-4" />} />
                <MetricBar label="Voice Channel Quality" value={91} tone="cyan" icon={<AudioLines className="size-4" />} />
                <MetricBar label="Motion Queue Readiness" value={74} tone="emerald" icon={<Cpu className="size-4" />} />
                <MetricBar label="Security Confidence" value={96} tone="amber" icon={<ShieldCheck className="size-4" />} />
              </div>
            </GlassPanel>
          </div>

          <div className="space-y-6">
            <GlassPanel className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Quant Feed</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Market Watch + PnL</div>
                </div>
                <CandlestickChart className="size-5 text-emerald-300" />
              </div>
              <div className="space-y-3">
                {feedRows.map((row) => (
                  <div key={row.symbol} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-medium text-white">{row.symbol}</div>
                        <div className="mt-1 text-xs text-white/45">Live market watch</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-white">{row.price}</div>
                        <div className={row.positive ? "text-xs text-emerald-300" : "text-xs text-rose-300"}>{row.delta}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-white/45">
                      <span>Strategy PnL</span>
                      <span className={row.positive ? "text-emerald-300" : "text-rose-300"}>{row.pnl}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-white/40">Activity Stream</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Runtime Event Flow</div>
                </div>
                <BarChart3 className="size-5 text-violet-200" />
              </div>
              <div className="space-y-3">
                {activityEvents.map((event) => (
                  <div key={`${event.time}-${event.title}`} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 size-2.5 rounded-full ${toneDot[event.tone as keyof typeof toneDot]}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-sm font-medium text-white">{event.title}</div>
                          <div className="text-xs text-white/35">{event.time}</div>
                        </div>
                        <div className="mt-1 text-sm leading-6 text-white/55">{event.detail}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="text-xs uppercase tracking-[0.26em] text-white/40">Scene Shortcuts</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { title: "Night Companion", desc: "Soft voice + emotional companionship", icon: <Waves className="size-4 text-violet-200" /> },
                  { title: "Market Alert", desc: "Price alerts + strategy narration", icon: <CandlestickChart className="size-4 text-emerald-300" /> },
                  { title: "Focus Assistant", desc: "Executive mode + low emotional interruption", icon: <Sparkles className="size-4 text-cyan-200" /> },
                  { title: "Secure Sync", desc: "Device inspection + risk confirmation", icon: <ShieldCheck className="size-4 text-amber-200" /> },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                      {item.icon}
                      {item.title}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-white/50">{item.desc}</div>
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
