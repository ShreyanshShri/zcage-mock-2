import "@rainbow-me/rainbowkit/styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "./providers";

export const metadata: Metadata = {
	title: "ZCage Identity Verification",
	description: "Secure, Private, Decentralized Identity Verification",
	viewport: "width=device-width, initial-scale=1",
	icons: {
		icon: "/favicon.ico",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="antialiased">
				<Providers>
					<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
						<nav className="bg-white shadow-sm border-b">
							<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
								<div className="flex justify-between h-16">
									<div className="flex items-center">
										<h1 className="text-xl font-bold text-blue-600">
											🔐 ZCage
										</h1>
									</div>
									<div className="flex items-center space-x-4">
										<span className="text-sm text-gray-500">
											Secure Identity Verification
										</span>
									</div>
								</div>
							</div>
						</nav>

						<main className="py-12 px-4 sm:px-6 lg:px-8">{children}</main>

						<footer className="bg-white border-t mt-auto">
							<div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
								<p className="text-center text-sm text-gray-500">
									© 2025 ZCage Identity. Privacy-first verification powered by
									blockchain.
								</p>
							</div>
						</footer>
					</div>
				</Providers>
			</body>
		</html>
	);
}
