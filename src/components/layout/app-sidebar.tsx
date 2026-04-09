"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { navItems } from "./nav-config";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-[290px] shrink-0 border-r border-white/8 bg-[linear-gradient(180deg,rgba(10,12,24,0.92),rgba(5,7,17,0.96))] px-5 py-6 lg:block">
      <div className="mb-6 rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
        <div className="text-xs uppercase tracking-[0.28em] text-white/40">Navigation</div>
        <div className="mt-2 text-sm text-white/60">
          Use the left navigation to jump home or switch across the main modules.
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex flex-col rounded-[24px] border px-4 py-4 transition-all",
                active
                  ? "border-amber-200/20 bg-amber-200/10 text-white shadow-[0_10px_30px_rgba(246,199,143,0.12)]"
                  : "border-white/8 bg-white/[0.03] text-white/60 hover:border-white/12 hover:bg-white/[0.05] hover:text-white",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium">{item.title}</span>
                {item.badge ? (
                  <span className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-cyan-100">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="mt-2 text-xs leading-5 text-white/40 group-hover:text-white/50">{item.description}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
