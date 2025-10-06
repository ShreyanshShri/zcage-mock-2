const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
	console.log("🚀 Starting ZCageNFT deployment...");

	const ZCageNFT = await hre.ethers.getContractFactory("ZCageNFT");
	console.log("📝 Deploying contract...");
	const zcageNFT = await ZCageNFT.deploy();

	await zcageNFT.waitForDeployment();
	const contractAddress = await zcageNFT.getAddress();

	console.log("✅ ZCageNFT deployed to:", contractAddress);
	console.log("🔗 Network: localhost");

	const [deployer] = await hre.ethers.getSigners();
	console.log("👤 Deployed by:", deployer.address);

	// Create contract info for frontend
	const contractInfo = {
		address: contractAddress,
		network: "localhost",
		chainId: 31337,
		deployedAt: new Date().toISOString(),
		abi: JSON.parse(zcageNFT.interface.formatJson()),
	};

	// Save contract info
	const frontendDir = path.join(__dirname, "../../frontend/src/utils");

	try {
		if (!fs.existsSync(frontendDir)) {
			fs.mkdirSync(frontendDir, { recursive: true });
		}
		fs.writeFileSync(
			path.join(frontendDir, "contract-info.json"),
			JSON.stringify(contractInfo, null, 2)
		);
		console.log(
			"📁 Contract info saved to frontend/src/utils/contract-info.json"
		);
	} catch (error) {
		console.log("⚠️ Could not save to frontend, saving to current directory");
		fs.writeFileSync(
			"contract-info.json",
			JSON.stringify(contractInfo, null, 2)
		);
		console.log("📁 Contract info saved to contract-info.json");
	}

	console.log("\n🎉 Deployment completed!");
	console.log("📋 Contract address:", contractAddress);
}

main()
	.then(() => process.exit(0))
	.catch((error) => {
		console.error("❌ Deployment failed:", error);
		process.exit(1);
	});
