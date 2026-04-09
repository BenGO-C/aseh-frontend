"use client";

import Link from "next/link";
import { Cpu, Gem, Link2, Shield, Sparkles, UserRound, Wallet } from "lucide-react";
import { useAccount } from "wagmi";

import { AppShell } from "@/components/layout/app-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { SiweAuthButton } from "@/components/shared/siwe-auth-button";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";

function shortenAddress(address?: string) {
  if (!address) return "Not connected";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatDateTime(value: string | null) {
  if (!value) return "No record yet";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

type ProfileClientProps = {
  isAuthenticated: boolean;
  dbUser: {
    displayName: string | null;
    address: string;
    chainId: number;
    lastLoginAt: string | null;
    createdAt: string;
  } | null;
  assets: Array<{
    id: string;
    assetId: string;
    sourceAssetId: string;
    title: string;
    author: string;
    creatorId: string;
    creatorName: string;
    price: string;
    currency: string;
    category: string;
    description: string;
    coverImage: string;
    version: string;
    ownershipStatus: string;
    clonedFrom: string;
    createdAt: string;
  }>;
};

export function ProfileClient({ isAuthenticated, dbUser, assets }: ProfileClientProps) {
  const { address, isConnected, chain, connector, status } = useAccount();

  return (
    <AppShell>
      <div className="space-y-6 pb-10">
        <GlassPanel className="p-6 md:p-8">
          <SectionHeading
            eyebrow="Identity Layer"
            title="User Identity & Asset View"
            description="This page shows wallet connection state, SIWE authentication state, the real user record in the database, and cloned persona assets. Future permissions, orders, and asset fulfillment will all be built on top of this identity layer."
            action={
              <div className="flex flex-wrap gap-3">
                <SiweAuthButton isAuthenticated={isAuthenticated} />
              </div>
            }
          />
        </GlassPanel>

        <div className="grid gap-4 lg:grid-cols-4">
          <StatCard label="User" value={dbUser?.displayName ?? "ASEH User"} hint={isAuthenticated ? "SIWE Authenticated" : "Wallet preview only"} icon={<UserRound className="size-4" />} />
          <StatCard label="Wallet" value={shortenAddress(address ?? dbUser?.address)} hint={isConnected ? "Connected" : "Disconnected"} tone="cyan" icon={<Wallet className="size-4" />} />
          <StatCard label="Network" value={chain?.name ?? (dbUser ? `Chain ${dbUser.chainId}` : "No chain")} hint="Current active chain" tone="violet" icon={<Gem className="size-4" />} />
          <StatCard label="Owned Assets" value={String(assets.length)} hint={assets.length > 0 ? "Saved in local DB" : "No clone yet"} tone="emerald" icon={<Shield className="size-4" />} />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <GlassPanel className="p-5 md:p-6">
            <div className="text-xs uppercase tracking-[0.26em] text-white/40">Account Summary</div>
            <div className="mt-4 space-y-3">
              {[
                ["Plan", "Ultimate Preview", <Sparkles key="s" className="size-4 text-amber-200" />],
                ["Wallet Address", shortenAddress(address ?? dbUser?.address), <Wallet key="w" className="size-4 text-fuchsia-200" />],
                ["Connector", connector?.name ?? "No connector", <Link2 key="l" className="size-4 text-rose-200" />],
                ["Connection Status", status, <UserRound key="u" className="size-4 text-cyan-200" />],
                ["SIWE Session", isAuthenticated ? "Active" : "Inactive", <Shield key="h" className="size-4 text-emerald-300" />],
                ["Last Login", formatDateTime(dbUser?.lastLoginAt ?? null), <Cpu key="c" className="size-4 text-amber-200" />],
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

          <GlassPanel className="p-5 md:p-6">
            <div className="text-xs uppercase tracking-[0.26em] text-white/40">Bound Runtime</div>
            <div className="mt-4 space-y-3">
              {[
                ["Primary Chain", chain?.name ?? (dbUser ? `Chain ${dbUser.chainId}` : "Awaiting connection")],
                ["Identity Anchor", isAuthenticated ? "Wallet + SIWE session + DB user" : isConnected ? "Wallet-bound only" : "Preview mode"],
                ["Companion Access", isAuthenticated ? "Authenticated for next-stage features" : "Complete SIWE to unlock"],
                ["User Record", dbUser ? `Created ${formatDateTime(dbUser.createdAt)}` : "No database record yet"],
              ].map(([name, statusText]) => (
                <div key={name} className="flex items-center gap-3 rounded-[24px] border border-white/8 bg-white/[0.04] px-4 py-4">
                  <Cpu className="size-4 text-amber-200" />
                  <div>
                    <div className="text-sm font-medium text-white">{name}</div>
                    <div className="text-xs text-white/45">{statusText}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        <GlassPanel className="p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.26em] text-white/40">Owned Marketplace Assets</div>
              <div className="mt-2 text-2xl font-semibold text-white">My Cloned Assets</div>
              <div className="mt-2 text-sm text-white/50">This section shows asset records already written into the database and can serve as the base layer for future permissions, subscriptions, and fulfillment.</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/55">
                {assets.length} items
              </div>
              <Link href="/marketplace">
                <Button variant="outline" className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]">
                  Go to Marketplace
                </Button>
              </Link>
            </div>
          </div>

          {assets.length === 0 ? (
            <div className="mt-5 rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] px-5 py-10 text-center text-sm text-white/50">
              No saved assets yet. Go to Marketplace and complete one Clone. Your asset list will appear here automatically after success.
            </div>
          ) : (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {assets.map((asset) => (
                <div key={asset.id} className="overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03]">
                  <div className="h-36 w-full" style={{ backgroundImage: asset.coverImage }} />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cyan-100">
                        {asset.category}
                      </span>
                      <span className="text-xs text-white/40">{formatDateTime(asset.createdAt)}</span>
                    </div>
                    <div className="mt-4 text-xl font-semibold text-white">{asset.title}</div>
                    <div className="mt-2 text-sm text-white/55">by {asset.author}</div>
                    <p className="mt-3 text-sm leading-6 text-white/55">{asset.description}</p>

                    <div className="mt-4 grid gap-2 text-xs text-white/55 sm:grid-cols-2">
                      <div>Version: {asset.version}</div>
                      <div>Status: {asset.ownershipStatus}</div>
                      <div>Creator: {asset.creatorName}</div>
                      <div>Source: {asset.clonedFrom}</div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-sm">
                      <div className="text-white/45">Source ID: {asset.sourceAssetId}</div>
                      <div className="font-medium text-white">{asset.price} {asset.currency}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassPanel>
      </div>
    </AppShell>
  );
}
