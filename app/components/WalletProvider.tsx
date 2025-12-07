"use client";

import "@rainbow-me/rainbowkit/styles.css";

import {
    getDefaultConfig,
    lightTheme,
    RainbowKitProvider,
} from "@rainbow-me/rainbowkit";

import { WagmiProvider } from "wagmi";

import { baseSepolia } from "viem/chains";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function WalletProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const config = getDefaultConfig({
        appName: "wallet-provider",
        projectId: process.env.NEXT_PUBLIC_PROJECT_ID || "wallet-provider",
        chains: [baseSepolia],
        ssr: true,
    });

    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider
                    theme={lightTheme({ borderRadius: "none" })}
                >
                    {children}
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}

