import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "cyan" | "violet" | "emerald";
  className?: string;
  icon?: ReactNode;
};

const toneMap = {
  default: "from-white/10 via-white/4 to-transparent text-white",
  cyan: "from-fuchsia-300/16 via-rose-200/8 to-transparent text-rose-50",
  violet: "from-violet-300/18 via-fuchsia-300/8 to-transparent text-fuchsia-50",
  emerald: "from-amber-200/16 via-rose-200/6 to-transparent text-amber-50",
};

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
  className,
  icon,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-[26px] border border-white/10 bg-gradient-to-br p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl",
        toneMap[tone],
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-[11px] uppercase tracking-[0.28em] text-white/42">{label}</span>
        {icon ? <span className="text-white/55">{icon}</span> : null}
      </div>
      <div className="text-[30px] font-semibold tracking-tight text-white">{value}</div>
      {hint ? <div className="mt-2 text-sm leading-6 text-white/52">{hint}</div> : null}
    </div>
  );
}
