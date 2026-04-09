import type { ReactNode } from "react";

import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.08),transparent_24%),radial-gradient(circle_at_78%_10%,rgba(244,114,182,0.12),transparent_24%),radial-gradient(circle_at_15%_85%,rgba(192,132,252,0.12),transparent_24%),linear-gradient(180deg,#090611_0%,#0d0915_34%,#120a14_65%,#06070c_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:42px_42px] opacity-[0.12]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.08),transparent_55%)]" />
      <div className="pointer-events-none absolute right-0 top-28 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.12),transparent_60%)] blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.12),transparent_60%)] blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1680px] gap-6 px-4 py-6 md:px-6 xl:px-8">
        <AppSidebar />
        <div className="min-w-0 flex-1">
          <AppHeader />
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
