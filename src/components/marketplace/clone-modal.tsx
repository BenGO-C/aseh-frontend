"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Loader2, Wallet, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/button";
import type { MarketplaceAsset } from "@/lib/marketplace";

type CloneModalProps = {
  open: boolean;
  onClose: () => void;
  asset: MarketplaceAsset | null;
};

export function CloneModal({ open, onClose, asset }: CloneModalProps) {
  const router = useRouter();
  const { isConnected } = useAccount();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const priceLabel = useMemo(() => {
    if (!asset) return "";
    return `${asset.price} ${asset.currency}`;
  }, [asset]);

  useEffect(() => {
    if (!open) {
      setLoading(false);
      setError(null);
      setSuccess(null);
    }
  }, [open]);

  if (!open || !asset) return null;

  async function handleClone() {
    if (!asset) return;

    if (!isConnected) {
      setError("Please connect your wallet first");
      setSuccess(null);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("/api/marketplace/clone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assetId: asset.id,
          sourceAssetId: asset.sourceAssetId,
          title: asset.title,
          author: asset.author,
          creatorId: asset.creatorId,
          creatorName: asset.creatorName,
          price: asset.price,
          currency: asset.currency,
          category: asset.tag,
          description: asset.description,
          coverImage: asset.coverImage,
          version: asset.version,
          ownershipStatus: asset.ownershipStatus,
          clonedFrom: asset.clonedFrom,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string; duplicated?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Clone failed");
      }

      setSuccess(data.duplicated ? data.message || "This asset is already in your Profile" : "Clone succeeded. The asset has been saved to your Profile");

      setTimeout(() => {
        onClose();
        router.push("/profile");
        router.refresh();
      }, 900);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Clone failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/72 p-4 backdrop-blur-md">
      <div className="w-full max-w-xl rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,35,0.96),rgba(8,10,22,0.94))] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Clone Preview</div>
            <h3 className="mt-2 text-2xl font-semibold text-white">{asset.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/55">
              This action triggers a simulated payment and database write. After completion, the asset will automatically redirect to your Profile page.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-5">
            <div className="text-xs uppercase tracking-[0.22em] text-white/35">Checkout Amount</div>
            <div className="mt-3 text-3xl font-semibold text-white">{priceLabel}</div>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
              <Wallet className="size-3.5" />
              {asset.currency} settlement ready
            </div>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-5">
            <div className="text-xs uppercase tracking-[0.22em] text-white/35">Included Assets</div>
            <div className="mt-4 space-y-3 text-sm text-white/72">
              {[`Version: ${asset.version}`, `Creator: ${asset.creatorName}`, `Source: ${asset.clonedFrom}`].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <Check className="size-4 text-emerald-300" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-violet-300/10 bg-violet-300/[0.06] p-4 text-sm leading-6 text-white/65">
          This version is a monetization demo only. It does not trigger real payment, but it saves the cloned asset to the local database for Profile display and downstream flow validation.
        </div>

        {error ? <div className="mt-4 rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">{error}</div> : null}
        {success ? <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-100">{success}</div> : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]" onClick={onClose} disabled={loading}>
            Maybe later
          </Button>
          <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200" onClick={handleClone} disabled={loading || !!success}>
            {loading ? <Loader2 className="size-4 animate-spin" /> : success ? <Check className="size-4" /> : <Copy className="size-4" />}
            {loading ? "Cloning..." : success ? "Done, redirecting" : "Confirm Clone"}
          </Button>
        </div>
      </div>
    </div>
  );
}
