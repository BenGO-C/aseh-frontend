"use client";

import Link from "next/link";
import { ArrowRight, Check, Gem, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { useAccount } from "wagmi";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { SiweAuthButton } from "@/components/shared/siwe-auth-button";
import { Button } from "@/components/ui/button";

function shortenAddress(address?: string) {
  if (!address) return "Not connected";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function OnboardingClient({ isAuthenticated }: { isAuthenticated: boolean }) {
  const { address, isConnected, chain } = useAccount();

  const rows = [
    ["Wallet", shortenAddress(address)],
    ["Network", chain?.name ?? "Awaiting connection"],
    ["SIWE Auth", isAuthenticated ? "Authenticated" : "Pending signature"],
    ["Identity Rights", isAuthenticated ? "Session ready" : "Connect + sign to unlock"],
  ] as const;

  const steps = [
    ["01", "Connect an EVM wallet", "Supports MetaMask, OKX Wallet, and WalletConnect."],
    ["02", "Start SIWE signature", "Sign the login message with your wallet to prove address ownership."],
    ["03", "Verify server session", "Validate nonce and signature, then issue a login cookie."],
    ["04", "Enter Profile / asset system", "Future assets, purchases, and personalization all depend on this login state."],
  ] as const;

  const checklist = [
    isConnected ? "Wallet connected" : "Waiting for wallet connection",
    isConnected ? `Current network: ${chain?.name ?? "EVM"}` : "Chain info not loaded yet",
    isAuthenticated ? "SIWE login successful" : "Waiting for SIWE signature",
    isAuthenticated ? "Server session established" : "Login cookie not created yet",
    "Next step: connect user system / Marketplace asset logic",
  ];

  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="p-6 md:p-8 xl:p-10">
          <div className="grid gap-8 xl:grid-cols-[1fr_1fr] xl:items-center">
            <SectionHeading
              eyebrow="User Onboarding"
              title="Login, Wallet Connection & AI Companion Initialization"
              description="SIWE is now integrated. Connect your wallet first, then sign on-chain to create a real Web3 identity session."
              action={
                <div className="flex flex-wrap gap-3">
                  <SiweAuthButton isAuthenticated={isAuthenticated} />
                  <Link href="/profile">
                    <Button variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.07]">
                      Go to Profile
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                </div>
              }
            />

            <GlassPanel className="p-5 md:p-6">
              <div className="text-xs uppercase tracking-[0.28em] text-amber-100/65">Activation Summary</div>
              <div className="mt-4 space-y-3">
                {[
                  [rows[0][0], rows[0][1], <Wallet key="w" className="size-4 text-fuchsia-200" />],
                  [rows[1][0], rows[1][1], <Sparkles key="s" className="size-4 text-rose-200" />],
                  [rows[2][0], rows[2][1], <ShieldCheck key="h" className="size-4 text-amber-200" />],
                  [rows[3][0], rows[3][1], <Gem key="g" className="size-4 text-violet-200" />],
                ].map(([label, value, icon], idx) => (
                  <div key={`${label}-${idx}`} className="flex items-center justify-between rounded-[24px] border border-white/8 bg-white/[0.04] px-4 py-4">
                    <div className="flex items-center gap-3 text-sm text-white/70">
                      {icon}
                      {label}
                    </div>
                    <div className="text-sm font-medium text-white">{value}</div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </GlassPanel>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <GlassPanel className="p-6 md:p-8">
            <div className="text-xs uppercase tracking-[0.28em] text-amber-100/65">Onboarding Flow</div>
            <div className="mt-6 space-y-4">
              {steps.map(([step, title, desc]) => (
                <div key={step} className="flex gap-4 rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                  <div className="text-2xl font-semibold text-amber-100/80">{step}</div>
                  <div>
                    <div className="text-base font-medium text-white">{title}</div>
                    <div className="mt-2 text-sm leading-7 text-white/58">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>

          <div className="space-y-6">
            <GlassPanel className="p-5 md:p-6">
              <div className="text-xs uppercase tracking-[0.28em] text-amber-100/65">Initialization Checklist</div>
              <div className="mt-4 space-y-3">
                {checklist.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[22px] border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-white/72">
                    <Check className="size-4 text-emerald-300" />
                    {item}
                  </div>
                ))}
              </div>
            </GlassPanel>

            <GlassPanel className="p-5 md:p-6">
              <div className="flex items-start gap-3 text-sm leading-7 text-white/65">
                <ShieldCheck className="mt-1 size-5 text-fuchsia-200" />
                The current version already supports a real SIWE login loop: nonce, signature, server verification, and cookie session. Next, it can be extended to database user records and the asset system.
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
