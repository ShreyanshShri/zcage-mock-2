"use client";

import { useState, useEffect } from "react";
import {
	useAccount,
	useConnect,
	useDisconnect,
	useWriteContract,
	useWaitForTransactionReceipt,
} from "wagmi";
import { injected } from "wagmi/connectors";
import { BaseError } from "viem";
import Image from "next/image";

// // Contract configuration
// const contractInfo = {
// 	address: "0x5fbdb2315678afecb367f032d93f642f64180aa3" as const, // Your deployed contract address
// 	abi: [
// 		{
// 			inputs: [
// 				{ internalType: "address", name: "to", type: "address" },
// 				{ internalType: "bool", name: "_ageVerified", type: "bool" },
// 				{ internalType: "string", name: "_nationality", type: "string" },
// 				{ internalType: "string", name: "_description", type: "string" },
// 			],
// 			name: "mintVerificationNFT",
// 			outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
// 			stateMutability: "nonpayable",
// 			type: "function",
// 		},
// 	] as const,
// };
import contractInfo from "../../utils/contract-info.json";

// Default identity badge image (place this in your public/images folder)
const DEFAULT_IMAGE_URL = "/images/default-certificate.png";

// GitHub hosted NFT image
const GENERATED_IMAGE_URL =
	"https://raw.githubusercontent.com/ShreyanshShri/mini-projects/main/ChatGPT%20Image%20Oct%204,%202025,%2001_49_01%20PM.png";

export default function IdentityVerification() {
	const [status, setStatus] = useState<
		"connecting" | "verifying" | "generating" | "minting" | "success"
	>("connecting");
	const [tokenId, setTokenId] = useState<number | null>(null);
	const [description, setDescription] = useState("");
	const [currentImage, setCurrentImage] = useState(DEFAULT_IMAGE_URL);
	const [showGeneratedImage, setShowGeneratedImage] = useState(false);

	// Wagmi hooks
	const { address, isConnected } = useAccount();
	const { connect } = useConnect();
	const { disconnect } = useDisconnect();

	// Contract interaction
	const {
		data: hash,
		isPending: isMinting,
		error: mintError,
		writeContract,
	} = useWriteContract();
	const { isLoading: isConfirming, isSuccess: isConfirmed } =
		useWaitForTransactionReceipt({
			hash,
		});

	// Auto-progress simulation
	useEffect(() => {
		if (isConnected && status === "connecting") {
			// Start DigiLocker verification simulation
			setTimeout(() => setStatus("verifying"), 1000);

			// Complete verification and show image generation
			setTimeout(() => setStatus("generating"), 3000);
		}
	}, [isConnected, status]);

	// Handle transaction success
	useEffect(() => {
		if (isConfirmed && hash) {
			setStatus("success");
			// Extract token ID from transaction (in real implementation, you'd parse logs)
			setTokenId(Math.floor(Math.random() * 1000) + 1);
		}
	}, [isConfirmed, hash]);

	// Helper functions
	const formatAddress = (addr: string) =>
		`${addr.slice(0, 6)}...${addr.slice(-4)}`;
	const formatTxHash = (txHash: string) =>
		`${txHash.slice(0, 10)}...${txHash.slice(-8)}`;

	// Handle image generation
	const handleGenerateImage = () => {
		if (!description.trim()) {
			alert("Please enter a description first");
			return;
		}

		setCurrentImage(GENERATED_IMAGE_URL);
		setShowGeneratedImage(true);
	};

	// Handle NFT minting
	const handleMintNFT = () => {
		if (!address || !description.trim() || !showGeneratedImage) {
			alert("Please generate an image first");
			return;
		}

		writeContract({
			address: contractInfo.address as `0x${string}`,
			abi: contractInfo.abi,
			functionName: "mintVerificationNFT",
			args: [address, true, "India", description],
		});
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
			<div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
				<div className="text-center space-y-6">
					{/* Header */}
					<div>
						<h1 className="text-3xl font-bold text-gray-900 mb-2">
							ZCage Identity
						</h1>
						<p className="text-gray-600">Decentralized Identity Verification</p>
					</div>

					{/* NFT Image Preview */}
					<div className="flex justify-center">
						<div className="relative">
							<img
								src={currentImage}
								alt="Identity NFT Preview"
								className="w-48 h-48 object-cover rounded-xl border-4 border-gray-200 shadow-lg"
								onError={(e) => {
									// Fallback to default image if GitHub image fails to load
									(e.target as HTMLImageElement).src = DEFAULT_IMAGE_URL;
								}}
							/>
							{!showGeneratedImage && (
								<div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-xl">
									<div
										style={{
											position: "relative",
											width: "100%",
											height: "100%",
										}}
									>
										<Image
											src={isConfirming ? "" : DEFAULT_IMAGE_URL}
											alt="Loading"
											fill
											style={{ objectFit: "cover" }}
										/>
									</div>
								</div>
							)}
						</div>
					</div>

					{/* Connection State */}
					{!isConnected ? (
						<div className="space-y-4">
							<button
								onClick={() => connect({ connector: injected() })}
								className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
							>
								🦊 Connect MetaMask
							</button>
						</div>
					) : (
						<div className="text-sm text-gray-600">
							<p>Wallet: {formatAddress(address!)}</p>
						</div>
					)}

					{/* Verification Status */}
					{status === "verifying" && (
						<>
							<div className="text-center space-y-2">
								<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
								<p className="text-gray-600">
									🔍 Oracle nodes are verifying your DigiLocker documents...
								</p>
							</div>
						</>
					)}

					{/* Image Generation State */}
					{status === "generating" && (
						<div className="space-y-4">
							<div className="text-center">
								<p className="text-green-600 font-medium">
									✅ Identity Verified Successfully!
								</p>
							</div>

							<div className="space-y-3">
								<label className="block text-left">
									<span className="text-gray-700 font-medium">
										Customize your Certificate:
									</span>
									<input
										type="text"
										value={description}
										onChange={(e) => setDescription(e.target.value)}
										placeholder="e.g., Verified Indian citizen, age 21+"
										className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
									/>
								</label>

								<button
									onClick={handleGenerateImage}
									// disabled={!description.trim()}
									className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white font-medium py-2 px-4 rounded-lg transition-colors"
								>
									🎨 Generate NFT Image
								</button>
							</div>

							{showGeneratedImage && (
								<div className="space-y-3">
									<div className="text-center text-green-600 font-medium">
										🎉 Image Generated Successfully!
									</div>
									<button
										onClick={handleMintNFT}
										disabled={isMinting || isConfirming}
										className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-medium py-3 px-6 rounded-lg transition-colors"
									>
										{isMinting ? "Confirm in MetaMask..." : "Mint Identity NFT"}
									</button>
								</div>
							)}
						</div>
					)}

					{/* Minting State */}
					{status === "minting" && (
						<>
							<div className="text-center space-y-2">
								<p className="text-blue-600">
									📝 Confirm transaction in MetaMask...
								</p>
							</div>
						</>
					)}

					{isConfirming && !isMinting && (
						<div className="text-center space-y-2">
							<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
							<p className="text-blue-600">
								⏳ Waiting for blockchain confirmation...
							</p>
						</div>
					)}

					{hash && (
						<div className="text-sm text-gray-600">
							<p>Transaction Hash:</p>
							<code className="bg-gray-100 px-2 py-1 rounded text-xs break-all">
								{formatTxHash(hash)}
							</code>
						</div>
					)}

					{/* Success State */}
					{status === "success" && (
						<div className="space-y-4">
							<div className="text-center">
								<div className="text-6xl mb-4">🏆</div>
								<h2 className="text-2xl font-bold text-green-600 mb-2">
									Your identity has been verified!
								</h2>
								<p className="text-gray-600">
									NFT #{tokenId} has been minted to your wallet
								</p>
							</div>

							<div className="bg-gray-50 p-4 rounded-lg space-y-2">
								<h3 className="font-medium text-gray-900">
									Transaction Details:
								</h3>
								<div className="space-y-1 text-sm text-gray-600">
									<div>
										<span className="font-medium">Hash: </span>
										<code className="bg-white px-2 py-1 rounded text-xs">
											{formatTxHash(hash!)}
										</code>
									</div>
									<div>
										<span className="font-medium">Contract: </span>
										<code className="bg-white px-2 py-1 rounded text-xs">
											{formatAddress(contractInfo.address)}
										</code>
									</div>
								</div>
							</div>

							<div className="text-center">
								<p className="text-sm text-gray-500">
									Your NFT will appear in MetaMask within a few minutes
								</p>
							</div>
						</div>
					)}

					{/* Error State */}
					{mintError && (
						<div className="bg-red-50 border border-red-200 rounded-lg p-4">
							<div className="flex">
								<div className="text-red-400">⚠️</div>
								<div className="ml-3">
									<h3 className="text-sm font-medium text-red-800">
										Error occurred during NFT minting:
									</h3>
									<div className="mt-2 text-sm text-red-700">
										{mintError
											? (mintError as BaseError).shortMessage ||
											  mintError.message
											: "Unknown error occurred"}
									</div>
								</div>
							</div>
						</div>
					)}

					{/* Disconnect */}
					{isConnected && (
						<button
							onClick={() => disconnect()}
							className="text-gray-500 hover:text-gray-700 text-sm underline"
						>
							Disconnect Wallet
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
