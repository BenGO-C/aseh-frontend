import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type TerminalLineProps = {
  prefix?: string;
  children: ReactNode;
  tone?: "default" | "cyan" | "violet" | "emerald" | "amber";
  className?: string;
};

const toneMap = {
  default: "text-cyan-100/85",
  cyan: "text-cyan-200",
  violet: "text-violet-200",
  emerald: "text-emerald-300",
  amber: "text-amber-200",
};

export function TerminalLine({
  prefix = "$",
  children,
  tone = "default",
  className,
}: TerminalLineProps) {
  return (
    <div className={cn("flex gap-3 font-mono text-sm leading-7", toneMap[tone], className)}>
      <span className="select-none text-white/28">{prefix}</span>
      <span>{children}</span>
    </div>
  );
}
