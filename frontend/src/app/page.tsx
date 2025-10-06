"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function HomePage() {
	const { isConnected, address } = useAccount();
	const [isMounted, setIsMounted] = useState<boolean>(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	const handleAuthenticate = (): void => {
		if (!address) {
			console.error("No wallet address found");
			return;
		}

		const redirectUrl = `http://localhost:3001/oauth?wallet=${address}&redirect_uri=${encodeURIComponent(
			window.location.origin
		)}/success`;

		window.location.href = redirectUrl;
	};

	if (!isMounted) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	return (
		<div className="max-w-4xl mx-auto text-center space-y-8">
			<h1 className="text-5xl font-bold text-gray-900 mb-4">
				ZCage Identity Verification
			</h1>
			<p className="text-xl text-gray-600 mb-8">
				Prove your identity with government documents while maintaining privacy
			</p>

			<div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
				<h2 className="text-2xl font-semibold text-gray-800">Get Started</h2>

				{!isConnected ? (
					<div className="space-y-4">
						<p className="text-gray-600">
							Connect your wallet to begin verification
						</p>
						<div className="flex justify-center">
							<ConnectButton />
						</div>
					</div>
				) : (
					<div className="space-y-4">
						<div className="bg-green-50 p-4 rounded-lg">
							<p className="text-green-800 font-medium">✅ Wallet Connected</p>
							<p className="text-green-600 text-sm mt-1 font-mono break-all">
								{address}
							</p>
						</div>

						<button
							onClick={handleAuthenticate}
							className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors duration-200 transform hover:scale-105"
						>
							🔐 Authenticate with DigiLocker
						</button>
					</div>
				)}
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
				<div className="bg-white p-6 rounded-lg shadow">
					<div className="text-3xl mb-4">🔒</div>
					<h3 className="font-semibold mb-2">Secure Verification</h3>
					<p className="text-gray-600 text-sm">
						Your documents are verified using government APIs
					</p>
				</div>
				<div className="bg-white p-6 rounded-lg shadow">
					<div className="text-3xl mb-4">🏆</div>
					<h3 className="font-semibold mb-2">NFT Certificate</h3>
					<p className="text-gray-600 text-sm">
						Receive a unique NFT as proof of verification
					</p>
				</div>
				<div className="bg-white p-6 rounded-lg shadow">
					<div className="text-3xl mb-4">🔐</div>
					<h3 className="font-semibold mb-2">Privacy First</h3>
					<p className="text-gray-600 text-sm">
						Zero-knowledge proofs protect your personal data
					</p>
				</div>
			</div>
		</div>
	);
}
