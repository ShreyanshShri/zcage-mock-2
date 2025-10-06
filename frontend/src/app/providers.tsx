"use client";

import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { mainnet, localhost } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import type { Chain } from "viem";

// Custom localhost chain with correct chainId
const customLocalhost: Chain = {
	...localhost,
	id: 31337,
	name: "Localhost",
	nativeCurrency: {
		decimals: 18,
		name: "Ethereum",
		symbol: "ETH",
	},
	rpcUrls: {
		default: { http: ["http://127.0.0.1:8545"] },
		public: { http: ["http://127.0.0.1:8545"] },
	},
	blockExplorers: {
		default: { name: "Local", url: "http://127.0.0.1:8545" },
	},
	testnet: true,
};

const config = getDefaultConfig({
	appName: "ZCage Identity",
	projectId:
		process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "your-project-id",
	chains: [customLocalhost, mainnet],
	ssr: true,
});

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60 * 5, // 5 minutes
			retry: 3,
		},
	},
});

interface ProvidersProps {
	children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
	return (
		<WagmiProvider config={config}>
			<QueryClientProvider client={queryClient}>
				<RainbowKitProvider initialChain={customLocalhost}>
					{children}
				</RainbowKitProvider>
			</QueryClientProvider>
		</WagmiProvider>
	);
}
