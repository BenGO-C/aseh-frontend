"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { SiweMessage } from "siwe";
import { useAccount, useDisconnect, useSignMessage } from "wagmi";

import { Button } from "@/components/ui/button";

function makeStatement() {
  return "Sign in to ASEH with your Ethereum wallet.";
}

type SiweAuthButtonProps = {
  isAuthenticated: boolean;
  onAuthenticated?: () => void;
};

export function SiweAuthButton({ isAuthenticated, onAuthenticated }: SiweAuthButtonProps) {
  const { address, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { signMessageAsync } = useSignMessage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    if (!address || !chain?.id) {
      setError("Please connect your wallet first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const nonceRes = await fetch("/api/siwe/nonce", { cache: "no-store" });
      const { nonce } = (await nonceRes.json()) as { nonce: string };

      const message = new SiweMessage({
        domain: window.location.host,
        address,
        statement: makeStatement(),
        uri: window.location.origin,
        version: "1",
        chainId: chain.id,
        nonce,
      });

      const preparedMessage = message.prepareMessage();
      const signature = await signMessageAsync({ message: preparedMessage });

      const verifyRes = await fetch("/api/siwe/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: preparedMessage, signature }),
      });

      const verifyData = (await verifyRes.json()) as { ok?: boolean; error?: string };
      if (!verifyRes.ok || !verifyData.ok) {
        throw new Error(verifyData.error || "SIWE login failed");
      }

      onAuthenticated?.();
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signature failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    setError(null);

    try {
      await fetch("/api/siwe/logout", { method: "POST" });
      disconnect();
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Logout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={isAuthenticated ? handleLogout : handleLogin} disabled={loading}>
        <ShieldCheck className="size-4" />
        {loading ? "Processing..." : isAuthenticated ? "Sign out of SIWE" : "Sign-In with Ethereum"}
      </Button>
      {error ? <div className="text-sm text-rose-300">{error}</div> : null}
    </div>
  );
}
