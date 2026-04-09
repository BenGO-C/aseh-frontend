"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RainbowKitProvider, darkTheme, getDefaultConfig } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { bsc } from "wagmi/chains";
import { useMemo, useState, type ReactNode } from "react";

import "@rainbow-me/rainbowkit/styles.css";

import { I18nProvider } from "@/components/providers/i18n-provider";

const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;
const hasWalletConnectProjectId = Boolean(walletConnectProjectId && walletConnectProjectId !== "demo-project-id");

type Web3ProviderProps = {
  children: ReactNode;
};

export function Web3Provider({ children }: Web3ProviderProps) {
  const [queryClient] = useState(() => new QueryClient());

  const config = useMemo(
    () =>
      getDefaultConfig({
        appName: "ASEH",
        projectId: hasWalletConnectProjectId ? walletConnectProjectId! : "demo-project-id",
        chains: [bsc],
        ssr: true,
      }),
    [],
  );

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: "#f6c78f",
            accentColorForeground: "#140e13",
            borderRadius: "large",
            overlayBlur: "small",
          })}
        >
          <I18nProvider>
            {!hasWalletConnectProjectId ? (
              <div className="border-b border-amber-200/10 bg-amber-200/8 px-4 py-2 text-center text-xs text-amber-100/80">
                WalletConnect is using a demo projectId for local UI preview. Real wallet connectivity may be limited until a production projectId is configured.
              </div>
            ) : null}
            {children}
          </I18nProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
