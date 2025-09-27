const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying CryptoDraw contracts...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // Deploy CryptoDrawNFT contract
  console.log("Deploying CryptoDrawNFT...");
  const CryptoDrawNFT = await ethers.getContractFactory("CryptoDrawNFT");
  const nftContract = await CryptoDrawNFT.deploy();
  await nftContract.deployed();
  console.log("CryptoDrawNFT deployed to:", nftContract.address);

  // Deploy DrawEngine contract
  console.log("Deploying DrawEngine...");
  const DrawEngine = await ethers.getContractFactory("DrawEngine");
  const drawEngine = await DrawEngine.deploy(deployer.address); // Platform wallet = deployer
  await drawEngine.deployed();
  console.log("DrawEngine deployed to:", drawEngine.address);

  // Save deployment addresses
  const deploymentInfo = {
    network: network.name,
    nftContract: nftContract.address,
    drawEngine: drawEngine.address,
    deployer: deployer.address,
    deployedAt: new Date().toISOString(),
  };

  console.log("Deployment completed!");
  console.log("Deployment info:", deploymentInfo);

  // Verify contracts on Etherscan (if on mainnet/testnet)
  if (network.name !== "hardhat" && network.name !== "localhost") {
    console.log("Verifying contracts on Etherscan...");

    try {
      await run("verify:verify", {
        address: nftContract.address,
        constructorArguments: [],
      });
      console.log("CryptoDrawNFT verified");

      await run("verify:verify", {
        address: drawEngine.address,
        constructorArguments: [deployer.address],
      });
      console.log("DrawEngine verified");
    } catch (error) {
      console.log("Verification failed:", error.message);
    }
  }

  return deploymentInfo;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

