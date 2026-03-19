const hre = require("hardhat");
const { ethers, network } = hre;
const fs = require("fs");
const path = require("path");

async function deployContract(name, args = []) {
  const factory = await ethers.getContractFactory(name);
  const contract = await factory.deploy(...args);
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log(`${name} deployed at: ${address}`);
  return contract;
}

async function main() {
  const [deployer] = await ethers.getSigners();
  const owner = deployer.address;

  // ====== Chỉ sửa các giá trị dưới đây nếu cần ======
  const CONFIG = {
    initialSupply: "0",    // token mint sẵn cho owner, thường để 0
    rate: 1000n,            // 1 ETH = 1000 GRANT
    softCapEth: "10",
    hardCapEth: "20",
    saleStartDelaySeconds: 30,
    saleDurationSeconds: 7 * 24 * 60 * 60,
  };
  // ================================================

  if (ethers.parseEther(CONFIG.softCapEth) > ethers.parseEther(CONFIG.hardCapEth)) {
    throw new Error("softCapEth must be <= hardCapEth");
  }

  console.log("Network:", network.name);
  console.log("Deployer:", owner);
  console.log("Balance:", ethers.formatEther(await ethers.provider.getBalance(owner)), "ETH");

  const registry = await deployContract("ProjectRegistry", [owner]);
  const treasury = await deployContract("GrantTreasury", [owner, await registry.getAddress()]);
  const token = await deployContract("GrantToken", [owner, ethers.parseEther(CONFIG.initialSupply)]);
  const crowdsale = await deployContract("GrantCrowdsale", [
    owner,
    await token.getAddress(),
    await treasury.getAddress(),
    CONFIG.rate,
    ethers.parseEther(CONFIG.softCapEth),
    ethers.parseEther(CONFIG.hardCapEth),
  ]);
  const voting = await deployContract("GrantVoting", [
    owner,
    await token.getAddress(),
    await registry.getAddress(),
  ]);

  console.log("\nConfiguring permissions...");
  await (await token.setMinter(await crowdsale.getAddress(), true)).wait();
  console.log("- Crowdsale granted minter permission on GrantToken");

  await (await treasury.setManager(owner, true)).wait();
  console.log("- Owner confirmed as treasury manager");

  const latestBlock = await ethers.provider.getBlock("latest");
  const startTime = Number(latestBlock.timestamp) + CONFIG.saleStartDelaySeconds;
  const endTime = startTime + CONFIG.saleDurationSeconds;

  await (await crowdsale.startSale(startTime, endTime)).wait();
  console.log(`- Sale starts at: ${new Date(startTime * 1000).toISOString()}`);
  console.log(`- Sale ends at  : ${new Date(endTime * 1000).toISOString()}`);

  const deployments = {
    network: network.name,
    chainId: (await ethers.provider.getNetwork()).chainId.toString(),
    deployer: owner,
    deployedAt: new Date().toISOString(),
    config: {
      initialSupply: ethers.parseEther(CONFIG.initialSupply).toString(),
      rate: CONFIG.rate.toString(),
      softCapWei: ethers.parseEther(CONFIG.softCapEth).toString(),
      hardCapWei: ethers.parseEther(CONFIG.hardCapEth).toString(),
      saleStartTime: startTime,
      saleEndTime: endTime,
    },
    contracts: {
      ProjectRegistry: await registry.getAddress(),
      GrantTreasury: await treasury.getAddress(),
      GrantToken: await token.getAddress(),
      GrantCrowdsale: await crowdsale.getAddress(),
      GrantVoting: await voting.getAddress(),
    },
  };

  const outDir = path.join(__dirname, "..", "deployments");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${network.name}.json`);
  fs.writeFileSync(outPath, JSON.stringify(deployments, null, 2));

  console.log("\nDeployment summary saved to:", outPath);
  console.log(JSON.stringify(deployments, null, 2));

  console.log("\nNext steps on localhost:");
  console.log("1. Run seed script to add demo projects");
  console.log("2. Buyers purchase GRANT with ETH via GrantCrowdsale.buyTokens()");
  console.log("3. Each buyer self-delegates vote: GrantToken.delegate(theirAddress)");
  console.log("4. Create a voting round with GrantVoting.createVotingRound(...)");
  console.log("5. Allocate/release funds with GrantTreasury after voting");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
