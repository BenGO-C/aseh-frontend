"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

import { WalletConnectButton } from "@/components/shared/wallet-connect-button";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#f6c78f,#f47cc7)] shadow-[0_10px_40px_rgba(246,199,143,0.35)]">
              <Sparkles className="size-5 text-slate-950" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.32em] text-white/45">ASEH</div>
              <div className="text-sm font-medium text-white/90">AI Soul & Evolution Hub</div>
            </div>
          </Link>
        </div>

        <div className="flex items-center justify-end">
          <WalletConnectButton />
        </div>
      </div>
    </header>
  );
}
