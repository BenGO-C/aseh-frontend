import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MetricBarProps = {
  label: string;
  value: number;
  suffix?: string;
  tone?: "cyan" | "violet" | "emerald" | "amber";
  icon?: ReactNode;
  className?: string;
};

const toneMap = {
  cyan: "from-cyan-300 to-sky-400",
  violet: "from-violet-300 to-fuchsia-400",
  emerald: "from-emerald-300 to-teal-400",
  amber: "from-amber-300 to-orange-400",
};

export function MetricBar({
  label,
  value,
  suffix = "%",
  tone = "cyan",
  icon,
  className,
}: MetricBarProps) {
  return (
    <div className={cn("rounded-2xl border border-white/8 bg-white/[0.03] p-4", className)}>
      <div className="mb-3 flex items-center justify-between gap-3 text-sm text-white/70">
        <span className="flex items-center gap-2">
          {icon ? <span className="text-white/50">{icon}</span> : null}
          {label}
        </span>
        <span className="font-medium text-white">{value}{suffix}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className={cn("h-full rounded-full bg-gradient-to-r", toneMap[tone])}
          style={{ width: `${Math.max(0, Math.min(value, 100))}%` }}
        />
      </div>
    </div>
  );
}
