import type { Metadata } from "next";

import { Web3Provider } from "@/components/providers/web3-provider";
import { getServerLocale } from "@/lib/i18n";

import "./globals.css";

export const metadata: Metadata = {
  title: "ASEH · AI Soul & Evolution Hub",
  description:
    "A premium AI companion control center combining emotional intelligence, memory evolution, and Web3-native personality assets.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();

  return (
    <html lang={locale} className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-background font-sans text-foreground">
        <Web3Provider>{children}</Web3Provider>
      </body>
    </html>
  );
}
